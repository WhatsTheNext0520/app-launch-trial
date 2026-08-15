import { Router } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";
import { authRequired, requireAdmin, publicUser } from "../middleware/auth.js";

const router = Router();
router.use(authRequired, requireAdmin);

router.get("/", async (req, res) => {
  const users = await prisma.user.findMany({ orderBy: { createdAt: "asc" } });
  res.json(users.map(publicUser));
});

router.post("/", async (req, res) => {
  const { username, password, role = "user", permissions = {} } = req.body || {};
  if (!username || !password || password.length < 8) {
    return res.status(400).json({ error: "Username and an 8+ character temporary password are required" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { username, passwordHash, role, permissions, approved: true, mustChangePassword: true },
  });
  res.status(201).json(publicUser(user));
});

router.patch("/:id", async (req, res) => {
  const { role, permissions, approved, resetPassword } = req.body || {};
  const data = {};
  if (role !== undefined) data.role = role;
  if (permissions !== undefined) data.permissions = permissions;
  if (approved !== undefined) data.approved = approved;
  if (resetPassword) {
    if (resetPassword.length < 8) return res.status(400).json({ error: "Temporary password must be 8+ characters" });
    data.passwordHash = await bcrypt.hash(resetPassword, 10);
    data.mustChangePassword = true;
    data.failedAttempts = 0;
    data.lockedUntil = null;
  }
  const user = await prisma.user.update({ where: { id: req.params.id }, data });
  res.json(publicUser(user));
});

router.delete("/:id", async (req, res) => {
  if (req.params.id === req.user.id) return res.status(400).json({ error: "Can't delete your own account" });
  await prisma.user.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

export default router;
