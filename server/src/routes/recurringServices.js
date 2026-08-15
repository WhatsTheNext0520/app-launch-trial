import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authRequired, requirePerm } from "../middleware/auth.js";
import { addMonths } from "../lib/recurrence.js";

const router = Router();
router.use(authRequired, requirePerm("clients"));

router.get("/", async (req, res) => {
  const { clientId } = req.query;
  const recurringServices = await prisma.recurringService.findMany({
    where: clientId ? { clientId } : undefined,
    include: { serviceType: true, asset: true, client: true },
    orderBy: { nextDueDate: "asc" },
  });
  res.json(recurringServices);
});

router.post("/", async (req, res) => {
  const { clientId, assetId, serviceTypeId, intervalMonths, lastCompletedDate, nextDueDate } = req.body || {};
  if (!clientId || !serviceTypeId || !intervalMonths) {
    return res.status(400).json({ error: "clientId, serviceTypeId and intervalMonths are required" });
  }
  const computedNextDue = nextDueDate
    ? new Date(nextDueDate)
    : lastCompletedDate
      ? addMonths(lastCompletedDate, intervalMonths)
      : null;
  const rs = await prisma.recurringService.create({
    data: {
      clientId,
      assetId: assetId || null,
      serviceTypeId,
      intervalMonths: Number(intervalMonths),
      lastCompletedDate: lastCompletedDate ? new Date(lastCompletedDate) : null,
      nextDueDate: computedNextDue,
    },
  });
  res.status(201).json(rs);
});

router.patch("/:id", async (req, res) => {
  const { intervalMonths, lastCompletedDate, nextDueDate } = req.body || {};
  const data = {};
  if (intervalMonths !== undefined) data.intervalMonths = Number(intervalMonths);
  if (lastCompletedDate !== undefined) data.lastCompletedDate = lastCompletedDate ? new Date(lastCompletedDate) : null;
  if (nextDueDate !== undefined) data.nextDueDate = nextDueDate ? new Date(nextDueDate) : null;
  res.json(await prisma.recurringService.update({ where: { id: req.params.id }, data }));
});

router.delete("/:id", async (req, res) => {
  await prisma.recurringService.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

export default router;
