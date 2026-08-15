import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authRequired, requireAdmin } from "../middleware/auth.js";

const router = Router();
router.use(authRequired);

router.get("/", async (req, res) => {
  res.json(await prisma.serviceType.findMany({ orderBy: { name: "asc" } }));
});

router.post("/", requireAdmin, async (req, res) => {
  const { name, pricingMode = "flat", unitPrice = 0, tierRule, isRenewable = false, defaultIntervalMonths } = req.body || {};
  if (!name) return res.status(400).json({ error: "Name is required" });
  const st = await prisma.serviceType.create({
    data: { name, pricingMode, unitPrice: Number(unitPrice) || 0, tierRule: tierRule || null, isRenewable, defaultIntervalMonths: defaultIntervalMonths ? Number(defaultIntervalMonths) : null },
  });
  res.status(201).json(st);
});

router.patch("/:id", requireAdmin, async (req, res) => {
  const { name, pricingMode, unitPrice, tierRule, isRenewable, defaultIntervalMonths } = req.body || {};
  const data = {};
  if (name !== undefined) data.name = name;
  if (pricingMode !== undefined) data.pricingMode = pricingMode;
  if (unitPrice !== undefined) data.unitPrice = Number(unitPrice) || 0;
  if (tierRule !== undefined) data.tierRule = tierRule;
  if (isRenewable !== undefined) data.isRenewable = isRenewable;
  if (defaultIntervalMonths !== undefined) data.defaultIntervalMonths = defaultIntervalMonths ? Number(defaultIntervalMonths) : null;
  res.json(await prisma.serviceType.update({ where: { id: req.params.id }, data }));
});

router.delete("/:id", requireAdmin, async (req, res) => {
  await prisma.serviceType.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

export default router;
