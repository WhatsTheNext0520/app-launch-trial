import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authRequired, requirePerm } from "../middleware/auth.js";
import { splitPay, hourlyPay, suggestJobPrice } from "../lib/pricing.js";
import { addMonths } from "../lib/recurrence.js";

const router = Router();
router.use(authRequired, requirePerm("clients"));

async function computePayBreakdown({ price, hours, workerIds, serviceTypes, settings }) {
  const hourlyMode = serviceTypes.length > 0 && serviceTypes.every((st) => st.pricingMode === "hourly");
  if (hourlyMode) {
    const workers = await prisma.worker.findMany({ where: { id: { in: workerIds } } });
    const perWorker = {};
    let workerTotal = 0;
    for (const id of workerIds) {
      const w = workers.find((x) => x.id === id) || { hourlyRate: 0 };
      const pay = hourlyPay(w, hours);
      perWorker[id] = pay;
      workerTotal += pay;
    }
    const mgmt = price * settings.mgmtRate;
    return { mode: "hourly", perWorker, mgmt, business: price - workerTotal - mgmt };
  }
  const { perWorker, mgmt, business } = splitPay(price, workerIds, settings);
  return { mode: "split", perWorker, mgmt, business };
}

// after a job is logged, advance (or create) the client's RecurringService rows for any
// renewable service types it covered — this is what makes "renewing services" self-tracking.
async function advanceRecurringServices({ clientId, assetId, date, serviceTypes }) {
  for (const st of serviceTypes.filter((s) => s.isRenewable)) {
    const existing = await prisma.recurringService.findFirst({
      where: { clientId, assetId: assetId || null, serviceTypeId: st.id },
    });
    const intervalMonths = existing?.intervalMonths || st.defaultIntervalMonths || 12;
    const nextDueDate = addMonths(date, intervalMonths);
    if (existing) {
      await prisma.recurringService.update({
        where: { id: existing.id },
        data: { lastCompletedDate: new Date(date), nextDueDate, intervalMonths },
      });
    } else {
      await prisma.recurringService.create({
        data: { clientId, assetId: assetId || null, serviceTypeId: st.id, intervalMonths, lastCompletedDate: new Date(date), nextDueDate },
      });
    }
  }
}

router.get("/", async (req, res) => {
  const { clientId } = req.query;
  const jobs = await prisma.job.findMany({
    where: clientId ? { clientId } : undefined,
    include: { client: true, asset: true },
    orderBy: { date: "desc" },
  });
  res.json(jobs);
});

router.post("/", async (req, res) => {
  const { clientId, assetId, date, workerIds = [], serviceTypeIds = [], hours = 0, price, paid = false, invoiceNumber, notes, extras = [] } = req.body || {};
  if (!clientId || !date) return res.status(400).json({ error: "clientId and date are required" });

  const [serviceTypes, settings, asset] = await Promise.all([
    prisma.serviceType.findMany({ where: { id: { in: serviceTypeIds } } }),
    prisma.payrollSettings.upsert({ where: { id: 1 }, update: {}, create: { id: 1 } }),
    assetId ? prisma.asset.findUnique({ where: { id: assetId } }) : null,
  ]);

  const size = Number(asset?.meta?.size) || 0;
  const finalPrice = price !== undefined && price !== "" ? Number(price) : suggestJobPrice(serviceTypes, { hours, size }).total;
  const payBreakdown = await computePayBreakdown({ price: finalPrice, hours, workerIds, serviceTypes, settings });

  const job = await prisma.job.create({
    data: {
      clientId, assetId: assetId || null, date: new Date(date), workerIds, serviceTypeIds,
      hours: Number(hours) || 0, price: finalPrice, paid, invoiceNumber, notes, extras, payBreakdown,
    },
  });

  await advanceRecurringServices({ clientId, assetId, date, serviceTypes });
  res.status(201).json(job);
});

router.patch("/:id", async (req, res) => {
  const existingJob = await prisma.job.findUnique({ where: { id: req.params.id } });
  if (!existingJob) return res.status(404).json({ error: "Not found" });
  const { assetId, date, workerIds, serviceTypeIds, hours, price, paid, invoiceNumber, notes, extras } = req.body || {};

  const nextWorkerIds = workerIds !== undefined ? workerIds : existingJob.workerIds;
  const nextServiceTypeIds = serviceTypeIds !== undefined ? serviceTypeIds : existingJob.serviceTypeIds;
  const nextHours = hours !== undefined ? Number(hours) || 0 : existingJob.hours;

  const [serviceTypes, settings] = await Promise.all([
    prisma.serviceType.findMany({ where: { id: { in: nextServiceTypeIds } } }),
    prisma.payrollSettings.upsert({ where: { id: 1 }, update: {}, create: { id: 1 } }),
  ]);
  const nextPrice = price !== undefined && price !== "" ? Number(price) : existingJob.price;
  const payBreakdown = await computePayBreakdown({ price: nextPrice, hours: nextHours, workerIds: nextWorkerIds, serviceTypes, settings });

  const data = { payBreakdown };
  if (assetId !== undefined) data.assetId = assetId || null;
  if (date !== undefined) data.date = new Date(date);
  if (workerIds !== undefined) data.workerIds = workerIds;
  if (serviceTypeIds !== undefined) data.serviceTypeIds = serviceTypeIds;
  if (hours !== undefined) data.hours = nextHours;
  data.price = nextPrice;
  if (paid !== undefined) data.paid = paid;
  if (invoiceNumber !== undefined) data.invoiceNumber = invoiceNumber;
  if (notes !== undefined) data.notes = notes;
  if (extras !== undefined) data.extras = extras;

  const job = await prisma.job.update({ where: { id: req.params.id }, data });

  if (date !== undefined || serviceTypeIds !== undefined) {
    await advanceRecurringServices({
      clientId: existingJob.clientId,
      assetId: data.assetId !== undefined ? data.assetId : existingJob.assetId,
      date: data.date || existingJob.date,
      serviceTypes,
    });
  }
  res.json(job);
});

router.delete("/:id", async (req, res) => {
  await prisma.job.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

// preview a suggested price for a set of service types + hours/size, without saving a job
router.post("/suggest-price", async (req, res) => {
  const { serviceTypeIds = [], hours = 0, size = 0 } = req.body || {};
  const serviceTypes = await prisma.serviceType.findMany({ where: { id: { in: serviceTypeIds } } });
  res.json(suggestJobPrice(serviceTypes, { hours, size }));
});

export default router;
