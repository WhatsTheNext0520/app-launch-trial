import React, { useEffect, useState } from "react";
import { BarChart, Bar, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "../../../lib/api.js";
import { C, font, money } from "../../../theme.js";

// Validated against this app's dark surface (#33281B) — see /tmp scratch validator run.
// Fixed categorical order, never cycled; assigned by index, not by value/rank.
const SERIES_COLORS = ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181", "#008300", "#9085e9", "#e66767"];

function CustomTooltip({ active, payload, label, currency }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: C.bark2, border: `1px solid ${C.line}`, borderRadius: 8, padding: "8px 12px", fontFamily: font.body }}>
      <div style={{ color: C.parchDim, fontSize: 11, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: C.parch, fontSize: 13, fontWeight: 700 }}>
          {currency ? money(p.value) : p.value?.toLocaleString?.() ?? p.value}
        </div>
      ))}
    </div>
  );
}

export default function ChartWidget({ widget }) {
  const [series, setSeries] = useState(null);
  const [error, setError] = useState("");
  const chartType = widget.config?.chartType || "bar";
  const currency = /revenue|price|pay|owed|balance/i.test(widget.metricKey);

  useEffect(() => {
    const params = new URLSearchParams();
    if (widget.config?.range) params.set("range", widget.config.range);
    if (widget.config?.months) params.set("months", widget.config.months);
    api.get(`/stats/${widget.metricKey}?${params}`).then((d) => setSeries(d.series || [])).catch((e) => setError(e.message));
  }, [widget.metricKey, widget.config?.range, widget.config?.months]);

  if (error) return <div style={{ color: C.red, fontSize: 13 }}>{error}</div>;
  if (!series) return <div style={{ color: C.parchDim, fontSize: 13 }}>Loading…</div>;
  if (!series.length) return <div style={{ color: C.parchDim, fontSize: 13 }}>No data yet.</div>;

  const axisStyle = { fontSize: 11, fill: C.parchDim, fontFamily: font.body };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: C.parchDim, fontWeight: 700, marginBottom: 6 }}>{widget.title}</div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "line" ? (
            <LineChart data={series} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={C.line} strokeDasharray="0" vertical={false} />
              <XAxis dataKey="name" tick={axisStyle} axisLine={{ stroke: C.line }} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={currency ? 48 : 32} />
              <Tooltip content={<CustomTooltip currency={currency} />} cursor={{ stroke: C.brass, strokeWidth: 1 }} />
              <Line type="monotone" dataKey="value" stroke={SERIES_COLORS[0]} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          ) : (
            <BarChart data={series} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={C.line} strokeDasharray="0" vertical={false} />
              <XAxis dataKey="name" tick={axisStyle} axisLine={{ stroke: C.line }} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={currency ? 48 : 32} />
              <Tooltip content={<CustomTooltip currency={currency} />} cursor={{ fill: "rgba(240,231,210,0.06)" }} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={40}>
                {series.map((_, i) => <Cell key={i} fill={SERIES_COLORS[i % SERIES_COLORS.length]} />)}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
