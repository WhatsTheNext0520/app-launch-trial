import { Router } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";
import { authRequired, signToken, publicUser } from "../middleware/auth.js";

const router = Router();

const ALL_PERMS = { clients: true, calendar: true, invoices: true, inventory: true, reports: true, payroll: true };
const LOCK_ATTEMPTS = 5;
const LOCK_MINUTES = 30;

router.get("/bootstrap-status", async (req, res) => {
  const count = await prisma.user.count();
  res.json({ needed: count === 0 });
});

router.post("/bootstrap", async (req, res) => {
  const count = await prisma.user.count();
  if (count > 0) return res.status(403).json({ error: "Already set up" });
  const { username, password } = req.body || {};
  if (!username || !password || password.length < 8) {
    return res.status(400).json({ error: "Username and an 8+ character password are required" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { username, passwordHash, role: "admin", permissions: ALL_PERMS, approved: true },
  });
  await prisma.payrollSettings.upsert({ where: { id: 1 }, update: {}, create: { id: 1 } });
  res.json({ token: signToken(user), user: publicUser(user) });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body || {};
  const user = await prisma.user.findUnique({ where: { username: username || "" } });
  if (!user) return res.status(401).json({ error: "Invalid username or password" });

  if (user.lockedUntil && new Date(user.lockedUntil) > new Date()) {
    return res.status(423).json({ error: "Account locked. Try again later." });
  }
  const ok = await bcrypt.compare(password || "", user.passwordHash);
  if (!ok) {
    const failedAttempts = user.failedAttempts + 1;
    const lockedUntil = failedAttempts >= LOCK_ATTEMPTS ? new Date(Date.now() + LOCK_MINUTES * 60 * 1000) : null;
    await prisma.user.update({ where: { id: user.id }, data: { failedAttempts, lockedUntil } });
    return res.status(401).json({ error: "Invalid username or password" });
  }
  if (!user.approved) return res.status(403).json({ error: "Account pending approval" });

  await prisma.user.update({ where: { id: user.id }, data: { failedAttempts: 0, lockedUntil: null } });
  res.json({ token: signToken(user), user: publicUser(user) });
});

router.get("/me", authRequired, (req, res) => res.json(publicUser(req.user)));

router.post("/change-password", authRequired, async (req, res) => {
  const { oldPassword, newPassword } = req.body || {};
  if (!newPassword || newPassword.length < 8) return res.status(400).json({ error: "New password must be 8+ characters" });
  const ok = await bcrypt.compare(oldPassword || "", req.user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Current password is incorrect" });
  const passwordHash = await bcrypt.hash(newPassword, 10);
  const user = await prisma.user.update({ where: { id: req.user.id }, data: { passwordHash, mustChangePassword: false } });
  res.json(publicUser(user));
});

export default router;
