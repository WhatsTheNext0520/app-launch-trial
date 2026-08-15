import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authRequired, requirePerm } from "../middleware/auth.js";

const router = Router();
router.use(authRequired, requirePerm("clients"));

router.get("/", async (req, res) => {
  const clients = await prisma.client.findMany({
    orderBy: { name: "asc" },
    include: { assets: true, _count: { select: { jobs: true } } },
  });
  res.json(clients);
});

router.get("/:id", async (req, res) => {
  const client = await prisma.client.findUnique({
    where: { id: req.params.id },
    include: {
      assets: true,
      recurringServices: { include: { serviceType: true, asset: true }, orderBy: { nextDueDate: "asc" } },
      jobs: { orderBy: { date: "desc" } },
    },
  });
  if (!client) return res.status(404).json({ error: "Not found" });
  res.json(client);
});

router.post("/", async (req, res) => {
  const { name, address, phone, notes } = req.body || {};
  if (!name) return res.status(400).json({ error: "Name is required" });
  const client = await prisma.client.create({ data: { name, address, phone, notes } });
  res.status(201).json(client);
});

router.patch("/:id", async (req, res) => {
  const { name, address, phone, notes } = req.body || {};
  const data = {};
  if (name !== undefined) data.name = name;
  if (address !== undefined) data.address = address;
  if (phone !== undefined) data.phone = phone;
  if (notes !== undefined) data.notes = notes;
  res.json(await prisma.client.update({ where: { id: req.params.id }, data }));
});

router.delete("/:id", async (req, res) => {
  await prisma.client.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

export default router;
