import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authRequired, requirePerm } from "../middleware/auth.js";

const router = Router();
router.use(authRequired, requirePerm("invoices"));

router.get("/", async (req, res) => {
  res.json(await prisma.invoice.findMany({ include: { client: true }, orderBy: { createdAt: "desc" } }));
});

router.post("/", async (req, res) => {
  const { clientId, lines = [], status = "open" } = req.body || {};
  if (!clientId) return res.status(400).json({ error: "clientId is required" });
  const count = await prisma.invoice.count();
  const number = `INV-${1001 + count}`;
  const invoice = await prisma.invoice.create({ data: { clientId, number, lines, status } });
  res.status(201).json(invoice);
});

// build an invoice from a client's unpaid jobs
router.post("/from-jobs", async (req, res) => {
  const { clientId, jobIds = [] } = req.body || {};
  if (!clientId || !jobIds.length) return res.status(400).json({ error: "clientId and jobIds are required" });
  const jobs = await prisma.job.findMany({ where: { id: { in: jobIds }, clientId } });
  const serviceTypes = await prisma.serviceType.findMany();
  const nameFor = (id) => serviceTypes.find((s) => s.id === id)?.name || "Service";
  const lines = jobs.map((j) => ({
    jobId: j.id,
    desc: (j.serviceTypeIds || []).map(nameFor).join(", ") || "Job",
    amount: j.price,
    date: j.date,
  }));
  const count = await prisma.invoice.count();
  const number = `INV-${1001 + count}`;
  const invoice = await prisma.invoice.create({ data: { clientId, number, lines, status: "open" } });
  await prisma.job.updateMany({ where: { id: { in: jobIds } }, data: { invoiceNumber: number } });
  res.status(201).json(invoice);
});

router.patch("/:id", async (req, res) => {
  const { status, lines } = req.body || {};
  const data = {};
  if (status !== undefined) data.status = status;
  if (lines !== undefined) data.lines = lines;
  const invoice = await prisma.invoice.update({ where: { id: req.params.id }, data });
  if (status === "paid") {
    const jobIds = (invoice.lines || []).map((l) => l.jobId).filter(Boolean);
    if (jobIds.length) await prisma.job.updateMany({ where: { id: { in: jobIds } }, data: { paid: true } });
  }
  res.json(invoice);
});

router.delete("/:id", async (req, res) => {
  await prisma.invoice.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

export default router;
