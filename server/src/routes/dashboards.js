import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authRequired } from "../middleware/auth.js";

const router = Router();
router.use(authRequired);

function canEdit(dashboard, user) {
  if (user.role === "admin") return true;
  return dashboard.ownerUserId === user.id;
}

router.get("/", async (req, res) => {
  const dashboards = await prisma.dashboard.findMany({
    where: { OR: [{ ownerUserId: req.user.id }, { ownerUserId: null }] },
    include: { widgets: { orderBy: { order: "asc" } } },
    orderBy: { createdAt: "asc" },
  });
  res.json(dashboards);
});

router.post("/", async (req, res) => {
  const { name, shared = false } = req.body || {};
  if (!name) return res.status(400).json({ error: "Name is required" });
  if (shared && req.user.role !== "admin") return res.status(403).json({ error: "Only admins can create shared dashboards" });
  const dashboard = await prisma.dashboard.create({
    data: { name, ownerUserId: shared ? null : req.user.id },
    include: { widgets: true },
  });
  res.status(201).json(dashboard);
});

router.post("/:id/duplicate", async (req, res) => {
  const source = await prisma.dashboard.findUnique({ where: { id: req.params.id }, include: { widgets: true } });
  if (!source) return res.status(404).json({ error: "Not found" });
  const copy = await prisma.dashboard.create({
    data: {
      name: `${source.name} (copy)`,
      ownerUserId: req.user.id,
      widgets: {
        create: source.widgets.map(({ id, dashboardId, ...w }) => w),
      },
    },
    include: { widgets: true },
  });
  res.status(201).json(copy);
});

router.patch("/:id", async (req, res) => {
  const dashboard = await prisma.dashboard.findUnique({ where: { id: req.params.id } });
  if (!dashboard) return res.status(404).json({ error: "Not found" });
  if (!canEdit(dashboard, req.user)) return res.status(403).json({ error: "Not your dashboard" });
  const { name, isDefault } = req.body || {};
  if (isDefault) {
    await prisma.dashboard.updateMany({ where: { ownerUserId: dashboard.ownerUserId }, data: { isDefault: false } });
  }
  const data = {};
  if (name !== undefined) data.name = name;
  if (isDefault !== undefined) data.isDefault = isDefault;
  const updated = await prisma.dashboard.update({ where: { id: req.params.id }, data, include: { widgets: { orderBy: { order: "asc" } } } });
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  const dashboard = await prisma.dashboard.findUnique({ where: { id: req.params.id } });
  if (!dashboard) return res.status(404).json({ error: "Not found" });
  if (!canEdit(dashboard, req.user)) return res.status(403).json({ error: "Not your dashboard" });
  await prisma.dashboard.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

router.post("/:id/widgets", async (req, res) => {
  const dashboard = await prisma.dashboard.findUnique({ where: { id: req.params.id } });
  if (!dashboard) return res.status(404).json({ error: "Not found" });
  if (!canEdit(dashboard, req.user)) return res.status(403).json({ error: "Not your dashboard" });
  const { type = "stat", title, metricKey, config = {}, x = 0, y = 0, w = 4, h = 3 } = req.body || {};
  if (!title || !metricKey) return res.status(400).json({ error: "title and metricKey are required" });
  const count = await prisma.widget.count({ where: { dashboardId: dashboard.id } });
  const widget = await prisma.widget.create({
    data: { dashboardId: dashboard.id, type, title, metricKey, config, x, y, w, h, order: count },
  });
  res.status(201).json(widget);
});

router.patch("/widgets/:widgetId", async (req, res) => {
  const widget = await prisma.widget.findUnique({ where: { id: req.params.widgetId }, include: { dashboard: true } });
  if (!widget) return res.status(404).json({ error: "Not found" });
  if (!canEdit(widget.dashboard, req.user)) return res.status(403).json({ error: "Not your dashboard" });
  const { title, metricKey, config, x, y, w, h, order } = req.body || {};
  const data = {};
  for (const [k, v] of Object.entries({ title, metricKey, config, x, y, w, h, order })) {
    if (v !== undefined) data[k] = v;
  }
  res.json(await prisma.widget.update({ where: { id: req.params.widgetId }, data }));
});

router.delete("/widgets/:widgetId", async (req, res) => {
  const widget = await prisma.widget.findUnique({ where: { id: req.params.widgetId }, include: { dashboard: true } });
  if (!widget) return res.status(404).json({ error: "Not found" });
  if (!canEdit(widget.dashboard, req.user)) return res.status(403).json({ error: "Not your dashboard" });
  await prisma.widget.delete({ where: { id: req.params.widgetId } });
  res.status(204).end();
});

// bulk layout update after a drag/resize session
router.patch("/:id/layout", async (req, res) => {
  const dashboard = await prisma.dashboard.findUnique({ where: { id: req.params.id } });
  if (!dashboard) return res.status(404).json({ error: "Not found" });
  if (!canEdit(dashboard, req.user)) return res.status(403).json({ error: "Not your dashboard" });
  const { widgets = [] } = req.body || {};
  await Promise.all(
    widgets.map((w, i) =>
      prisma.widget.update({ where: { id: w.id }, data: { x: w.x, y: w.y, w: w.w, h: w.h, order: i } })
    )
  );
  const updated = await prisma.dashboard.findUnique({ where: { id: req.params.id }, include: { widgets: { orderBy: { order: "asc" } } } });
  res.json(updated);
});

export default router;
