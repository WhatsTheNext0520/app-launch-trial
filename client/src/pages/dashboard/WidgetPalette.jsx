import React, { useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { Card, Input, Btn, Label, Select, Toggle } from "../../components/ui.jsx";
import { C } from "../../theme.js";

const RANGE_OPTIONS = [{ value: "7d", label: "Last 7 days" }, { value: "30d", label: "Last 30 days" }, { value: "90d", label: "Last 90 days" }, { value: "1y", label: "Last year" }, { value: "all", label: "All time" }];

export default function WidgetPalette({ onAdd, onClose }) {
  const [metrics, setMetrics] = useState([]);
  const [metricKey, setMetricKey] = useState("");
  const [title, setTitle] = useState("");
  const [range, setRange] = useState("30d");
  const [chartType, setChartType] = useState("bar");
  const [limit, setLimit] = useState("8");

  useEffect(() => { api.get("/stats/metrics").then(setMetrics).catch(() => {}); }, []);

  const metric = metrics.find((m) => m.key === metricKey);
  useEffect(() => { if (metric) setTitle(metric.label); }, [metricKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = (e) => {
    e.preventDefault();
    if (!metric) return;
    const type = metric.kind === "series" ? "chart" : metric.kind === "list" ? "list" : "stat";
    const config = {};
    if (metric.kind === "series" || metric.kind === "number" || metric.kind === "currency") {
      if (metric.key.includes("trend")) config.months = 6; else config.range = range;
    }
    if (metric.kind === "series") config.chartType = chartType;
    if (metric.kind === "list") config.limit = Number(limit) || 8;
    onAdd({ type, title: title || metric.label, metricKey: metric.key, config });
  };

  return (
    <Card style={{ border: `1px solid ${C.ember}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div style={{ fontWeight: 800 }}>Add widget</div>
        <button onClick={onClose} style={{ background: "none", border: "none", color: C.parchDim, cursor: "pointer", fontSize: 18 }}>×</button>
      </div>
      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div>
          <Label>Metric</Label>
          <Select value={metricKey} onChange={(e) => setMetricKey(e.target.value)}
            options={[{ value: "", label: "Pick a metric…" }, ...metrics.map((m) => ({ value: m.key, label: m.label }))]} />
        </div>
        {metric && (
          <>
            <div><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} /></div>
            {metric.kind === "series" && !metric.key.includes("trend") && (
              <div><Label>Chart type</Label><Toggle value={chartType} onChange={setChartType} options={[{ value: "bar", label: "Bar" }, { value: "line", label: "Line" }]} /></div>
            )}
            {(metric.kind === "series" && !metric.key.includes("trend")) || metric.kind === "number" || metric.kind === "currency" ? (
              <div><Label>Range</Label><Select value={range} onChange={(e) => setRange(e.target.value)} options={RANGE_OPTIONS} /></div>
            ) : null}
            {metric.kind === "list" && (
              <div><Label>How many rows</Label><Input inputMode="numeric" value={limit} onChange={(e) => setLimit(e.target.value)} /></div>
            )}
          </>
        )}
        <Btn type="submit" disabled={!metric}>Add to dashboard</Btn>
      </form>
    </Card>
  );
}
