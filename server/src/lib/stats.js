import { prisma } from "./prisma.js";

function resolveFrom(range) {
  const days = { "7d": 7, "30d": 30, "90d": 90, "1y": 365 }[range];
  if (!days) return null; // "all" or unknown -> no lower bound
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

export const METRICS = {
  total_revenue: {
    label: "Total revenue",
    kind: "currency",
    async compute({ range }) {
      const from = resolveFrom(range);
      const jobs = await prisma.job.findMany({ where: from ? { date: { gte: from } } : undefined });
      return { value: jobs.reduce((s, j) => s + j.price, 0) };
    },
  },
  outstanding_balance: {
    label: "Outstanding balance",
    kind: "currency",
    async compute({ range }) {
      const from = resolveFrom(range);
      const jobs = await prisma.job.findMany({ where: { paid: false, ...(from ? { date: { gte: from } } : {}) } });
      return { value: jobs.reduce((s, j) => s + j.price, 0) };
    },
  },
  jobs_completed: {
    label: "Jobs completed",
    kind: "number",
    async compute({ range }) {
      const from = resolveFrom(range);
      const count = await prisma.job.count({ where: from ? { date: { gte: from } } : undefined });
      return { value: count };
    },
  },
  low_stock_count: {
    label: "Low stock items",
    kind: "number",
    async compute() {
      const items = await prisma.inventoryItem.findMany();
      return { value: items.filter((i) => i.qty <= i.lowAt).length };
    },
  },
  renewals_due_count: {
    label: "Renewals due (30d)",
    kind: "number",
    async compute() {
      const in30 = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
      const value = await prisma.recurringService.count({ where: { nextDueDate: { lte: in30 } } });
      return { value };
    },
  },
  renewals_due_list: {
    label: "Upcoming renewals",
    kind: "list",
    async compute({ limit }) {
      const rows = await prisma.recurringService.findMany({
        where: { nextDueDate: { not: null } },
        orderBy: { nextDueDate: "asc" },
        take: Number(limit) || 8,
        include: { client: true, serviceType: true, asset: true },
      });
      return {
        items: rows.map((r) => ({
          id: r.id,
          title: `${r.client.name} — ${r.serviceType.name}${r.asset ? " (" + r.asset.label + ")" : ""}`,
          date: r.nextDueDate,
        })),
      };
    },
  },
  revenue_by_worker: {
    label: "Revenue split by worker",
    kind: "series",
    async compute({ range }) {
      const from = resolveFrom(range);
      const [jobs, workers] = await Promise.all([
        prisma.job.findMany({ where: from ? { date: { gte: from } } : undefined }),
        prisma.worker.findMany(),
      ]);
      const totals = {};
      for (const j of jobs) {
        const perWorker = j.payBreakdown?.perWorker || {};
        for (const [id, amt] of Object.entries(perWorker)) totals[id] = (totals[id] || 0) + amt;
      }
      return { series: workers.map((w) => ({ name: w.name, value: totals[w.id] || 0 })) };
    },
  },
  revenue_trend_monthly: {
    label: "Revenue trend (monthly)",
    kind: "series",
    async compute({ months }) {
      const n = Number(months) || 6;
      const start = new Date();
      start.setDate(1);
      start.setHours(0, 0, 0, 0);
      start.setMonth(start.getMonth() - (n - 1));
      const jobs = await prisma.job.findMany({ where: { date: { gte: start } } });
      const buckets = {};
      const order = [];
      for (let i = 0; i < n; i++) {
        const d = new Date(start);
        d.setMonth(d.getMonth() + i);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        buckets[key] = 0;
        order.push(key);
      }
      for (const j of jobs) {
        const d = new Date(j.date);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        if (key in buckets) buckets[key] += j.price;
      }
      return { series: order.map((key) => ({ name: key, value: buckets[key] })) };
    },
  },
  jobs_by_service_type: {
    label: "Jobs by service type",
    kind: "series",
    async compute({ range }) {
      const from = resolveFrom(range);
      const [jobs, serviceTypes] = await Promise.all([
        prisma.job.findMany({ where: from ? { date: { gte: from } } : undefined }),
        prisma.serviceType.findMany(),
      ]);
      const counts = {};
      for (const j of jobs) for (const id of j.serviceTypeIds || []) counts[id] = (counts[id] || 0) + 1;
      return { series: serviceTypes.map((st) => ({ name: st.name, value: counts[st.id] || 0 })).filter((r) => r.value > 0) };
    },
  },
};

export async function computeMetric(key, params = {}) {
  const metric = METRICS[key];
  if (!metric) throw Object.assign(new Error(`Unknown metric: ${key}`), { status: 400 });
  const result = await metric.compute(params);
  return { key, label: metric.label, kind: metric.kind, ...result };
}
