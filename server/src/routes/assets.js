import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authRequired, requirePerm } from "../middleware/auth.js";

const router = Router();
router.use(authRequired, requirePerm("clients"));

router.post("/", async (req, res) => {
  const { clientId, label, kind, meta } = req.body || {};
  if (!clientId || !label) return res.status(400).json({ error: "clientId and label are required" });
  const asset = await prisma.asset.create({ data: { clientId, label, kind, meta: meta || {} } });
  res.status(201).json(asset);
});

router.patch("/:id", async (req, res) => {
  const { label, kind, meta } = req.body || {};
  const data = {};
  if (label !== undefined) data.label = label;
  if (kind !== undefined) data.kind = kind;
  if (meta !== undefined) data.meta = meta;
  res.json(await prisma.asset.update({ where: { id: req.params.id }, data }));
});

router.delete("/:id", async (req, res) => {
  await prisma.asset.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

export default router;
