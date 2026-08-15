import React, { useEffect, useState } from "react";
import { api } from "../../../lib/api.js";
import { C, font } from "../../../theme.js";

export default function ListWidget({ widget }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams();
    if (widget.config?.limit) params.set("limit", widget.config.limit);
    api.get(`/stats/${widget.metricKey}?${params}`).then((d) => setItems(d.items || [])).catch((e) => setError(e.message));
  }, [widget.metricKey, widget.config?.limit]);

  if (error) return <div style={{ color: C.red, fontSize: 13 }}>{error}</div>;
  if (!items) return <div style={{ color: C.parchDim, fontSize: 13 }}>Loading…</div>;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: C.parchDim, fontWeight: 700, marginBottom: 6 }}>{widget.title}</div>
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
        {items.map((it) => (
          <div key={it.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "4px 0", borderTop: `1px solid ${C.line}` }}>
            <span style={{ color: C.parch }}>{it.title}</span>
            {it.date && <span style={{ color: C.brass, whiteSpace: "nowrap", marginLeft: 8 }}>{new Date(it.date).toLocaleDateString()}</span>}
          </div>
        ))}
        {items.length === 0 && <div style={{ color: C.parchDim, fontSize: 13 }}>Nothing here.</div>}
      </div>
    </div>
  );
}
