import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authRequired, requireAdmin, requirePerm } from "../middleware/auth.js";

const router = Router();
router.use(authRequired);

router.get("/", requirePerm("payroll"), async (req, res) => {
  res.json(await prisma.worker.findMany({ orderBy: { createdAt: "asc" } }));
});

router.post("/", requireAdmin, async (req, res) => {
  const { name, hourlyRate = 0, active = true } = req.body || {};
  if (!name) return res.status(400).json({ error: "Name is required" });
  const worker = await prisma.worker.create({ data: { name, hourlyRate: Number(hourlyRate) || 0, active } });
  res.status(201).json(worker);
});

router.patch("/:id", requireAdmin, async (req, res) => {
  const { name, hourlyRate, active } = req.body || {};
  const data = {};
  if (name !== undefined) data.name = name;
  if (hourlyRate !== undefined) data.hourlyRate = Number(hourlyRate) || 0;
  if (active !== undefined) data.active = active;
  res.json(await prisma.worker.update({ where: { id: req.params.id }, data }));
});

router.delete("/:id", requireAdmin, async (req, res) => {
  await prisma.worker.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

export default router;
