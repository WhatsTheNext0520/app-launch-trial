import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authRequired, requirePerm } from "../middleware/auth.js";

const router = Router();
router.use(authRequired, requirePerm("inventory"));

router.get("/", async (req, res) => {
  res.json(await prisma.inventoryItem.findMany({ orderBy: { name: "asc" } }));
});

router.post("/", async (req, res) => {
  const { name, qty = 0, price = 0, lowAt = 0, category } = req.body || {};
  if (!name) return res.status(400).json({ error: "Name is required" });
  const item = await prisma.inventoryItem.create({ data: { name, qty: Number(qty) || 0, price: Number(price) || 0, lowAt: Number(lowAt) || 0, category } });
  res.status(201).json(item);
});

router.patch("/:id", async (req, res) => {
  const { name, qty, price, lowAt, category } = req.body || {};
  const data = {};
  if (name !== undefined) data.name = name;
  if (qty !== undefined) data.qty = Number(qty) || 0;
  if (price !== undefined) data.price = Number(price) || 0;
  if (lowAt !== undefined) data.lowAt = Number(lowAt) || 0;
  if (category !== undefined) data.category = category;
  res.json(await prisma.inventoryItem.update({ where: { id: req.params.id }, data }));
});

router.delete("/:id", async (req, res) => {
  await prisma.inventoryItem.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

export default router;
