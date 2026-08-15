import React, { useEffect, useState } from "react";
import { api } from "../../../lib/api.js";
import { C, font, money } from "../../../theme.js";

export default function StatWidget({ widget }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams();
    if (widget.config?.range) params.set("range", widget.config.range);
    api.get(`/stats/${widget.metricKey}?${params}`).then(setData).catch((e) => setError(e.message));
  }, [widget.metricKey, widget.config?.range]);

  if (error) return <div style={{ color: C.red, fontSize: 13 }}>{error}</div>;
  if (!data) return <div style={{ color: C.parchDim, fontSize: 13 }}>Loading…</div>;

  const display = data.kind === "currency" ? money(data.value) : (data.value ?? 0).toLocaleString();

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: C.parchDim, fontWeight: 700 }}>{widget.title}</div>
      <div style={{ fontFamily: font.display, fontSize: 34, color: C.ember, marginTop: 6 }}>{display}</div>
      {widget.config?.range && <div style={{ color: C.brass, fontSize: 11, marginTop: 4 }}>last {widget.config.range}</div>}
    </div>
  );
}
