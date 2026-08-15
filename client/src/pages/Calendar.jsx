import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api.js";
import { Card, Pill } from "../components/ui.jsx";
import { C, font } from "../theme.js";

export default function Calendar() {
  const [renewals, setRenewals] = useState([]);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api.get("/recurring-services").then(setRenewals).catch(() => {});
    api.get("/jobs").then((all) => setJobs(all.slice(0, 20))).catch(() => {});
  }, []);

  const now = new Date();
  const overdue = renewals.filter((r) => r.nextDueDate && new Date(r.nextDueDate) < now);
  const soon = renewals.filter((r) => r.nextDueDate && new Date(r.nextDueDate) >= now && new Date(r.nextDueDate) < new Date(now.getTime() + 30 * 86400000));
  const later = renewals.filter((r) => r.nextDueDate && new Date(r.nextDueDate) >= new Date(now.getTime() + 30 * 86400000));

  const Group = ({ title, rows, color }) => rows.length > 0 && (
    <Card>
      <div style={{ fontWeight: 800, marginBottom: 8 }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {rows.map((r) => (
          <Link key={r.id} to={`/clients/${r.clientId}`} style={{ textDecoration: "none", display: "flex", justifyContent: "space-between", color: C.parch, padding: "6px 0", borderTop: `1px solid ${C.line}` }}>
            <span>{r.client.name} — {r.serviceType.name}{r.asset ? ` (${r.asset.label})` : ""}</span>
            <Pill color={color}>{new Date(r.nextDueDate).toLocaleDateString()}</Pill>
          </Link>
        ))}
      </div>
    </Card>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontFamily: font.display, fontSize: 24, color: C.ember }}>Calendar</div>
      <div style={{ color: C.parchDim, fontSize: 13 }}>Upcoming renewals and recent job activity, soonest first.</div>

      <Group title="Overdue renewals" rows={overdue} color={C.red} />
      <Group title="Due within 30 days" rows={soon} color={C.ember} />
      <Group title="Later" rows={later} color={C.moss} />
      {overdue.length + soon.length + later.length === 0 && <div style={{ color: C.parchDim }}>No renewing services tracked yet.</div>}

      <Card>
        <div style={{ fontWeight: 800, marginBottom: 8 }}>Recent jobs</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {jobs.map((j) => (
            <Link key={j.id} to={`/clients/${j.clientId}`} style={{ textDecoration: "none", display: "flex", justifyContent: "space-between", color: C.parch, padding: "6px 0", borderTop: `1px solid ${C.line}` }}>
              <span>{j.client?.name}</span>
              <span style={{ color: C.parchDim }}>{new Date(j.date).toLocaleDateString()}</span>
            </Link>
          ))}
          {jobs.length === 0 && <div style={{ color: C.parchDim, fontSize: 13 }}>No jobs logged yet.</div>}
        </div>
      </Card>
    </div>
  );
}
