import { Router } from "express";
import { authRequired } from "../middleware/auth.js";
import { METRICS, computeMetric } from "../lib/stats.js";

const router = Router();
router.use(authRequired);

router.get("/metrics", (req, res) => {
  res.json(Object.entries(METRICS).map(([key, m]) => ({ key, label: m.label, kind: m.kind })));
});

router.get("/:key", async (req, res, next) => {
  try {
    res.json(await computeMetric(req.params.key, req.query));
  } catch (err) {
    next(err);
  }
});

export default router;
