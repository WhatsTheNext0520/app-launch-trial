import "dotenv/config";
import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import workerRoutes from "./routes/workers.js";
import payrollSettingsRoutes from "./routes/payrollSettings.js";
import clientRoutes from "./routes/clients.js";
import assetRoutes from "./routes/assets.js";
import serviceTypeRoutes from "./routes/serviceTypes.js";
import recurringServiceRoutes from "./routes/recurringServices.js";
import jobRoutes from "./routes/jobs.js";
import inventoryRoutes from "./routes/inventory.js";
import invoiceRoutes from "./routes/invoices.js";
import dashboardRoutes from "./routes/dashboards.js";
import statsRoutes from "./routes/stats.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/workers", workerRoutes);
app.use("/api/payroll-settings", payrollSettingsRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/assets", assetRoutes);
app.use("/api/service-types", serviceTypeRoutes);
app.use("/api/recurring-services", recurringServiceRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/dashboards", dashboardRoutes);
app.use("/api/stats", statsRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`ServiceHub API listening on :${port}`));
