import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authRequired, requireAdmin, requirePerm } from "../middleware/auth.js";

const router = Router();
router.use(authRequired);

router.get("/", requirePerm("payroll"), async (req, res) => {
  const settings = await prisma.payrollSettings.upsert({ where: { id: 1 }, update: {}, create: { id: 1 } });
  res.json(settings);
});

router.patch("/", requireAdmin, async (req, res) => {
  const { bothRate, soloRate, mgmtRate } = req.body || {};
  const data = {};
  if (bothRate !== undefined) data.bothRate = Number(bothRate);
  if (soloRate !== undefined) data.soloRate = Number(soloRate);
  if (mgmtRate !== undefined) data.mgmtRate = Number(mgmtRate);
  const settings = await prisma.payrollSettings.upsert({ where: { id: 1 }, update: data, create: { id: 1, ...data } });
  res.json(settings);
});

export default router;
