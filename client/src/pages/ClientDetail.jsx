import React, { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../lib/api.js";
import { Card, Input, Btn, Label, Section, Row2, MultiPicker, Pill, ConfirmBtn } from "../components/ui.jsx";
import { C, font, money } from "../theme.js";

function AssetForm({ clientId, onAdded }) {
  const [label, setLabel] = useState("");
  const [kind, setKind] = useState("");
  const [size, setSize] = useState("");
  const add = async (e) => {
    e.preventDefault();
    if (!label) return;
    await api.post("/assets", { clientId, label, kind, meta: size ? { size: Number(size) } : {} });
    setLabel(""); setKind(""); setSize("");
    onAdded();
  };
  return (
    <form onSubmit={add} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Input placeholder="Label (e.g. Tank 1)" value={label} onChange={(e) => setLabel(e.target.value)} style={{ flex: 2, minWidth: 140 }} />
      <Input placeholder="Kind (optional)" value={kind} onChange={(e) => setKind(e.target.value)} style={{ flex: 1, minWidth: 100 }} />
      <Input placeholder="Size (optional)" inputMode="decimal" value={size} onChange={(e) => setSize(e.target.value)} style={{ flex: 1, minWidth: 100 }} />
      <Btn kind="dark" type="submit">+ Add asset</Btn>
    </form>
  );
}

function RecurringServiceForm({ clientId, assets, serviceTypes, onAdded }) {
  const [serviceTypeId, setServiceTypeId] = useState("");
  const [assetId, setAssetId] = useState("");
  const [intervalMonths, setIntervalMonths] = useState("");
  const renewable = serviceTypes.filter((s) => s.isRenewable);
  useEffect(() => {
    const st = serviceTypes.find((s) => s.id === serviceTypeId);
    if (st?.defaultIntervalMonths) setIntervalMonths(String(st.defaultIntervalMonths));
  }, [serviceTypeId]); // eslint-disable-line react-hooks/exhaustive-deps

  const add = async (e) => {
    e.preventDefault();
    if (!serviceTypeId || !intervalMonths) return;
    await api.post("/recurring-services", { clientId, assetId: assetId || undefined, serviceTypeId, intervalMonths: Number(intervalMonths) });
    setServiceTypeId(""); setAssetId(""); setIntervalMonths("");
    onAdded();
  };
  if (!renewable.length) return <div style={{ color: C.parchDim, fontSize: 13 }}>No renewable service types yet — add one in Service Catalog.</div>;
  return (
    <form onSubmit={add} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <select value={serviceTypeId} onChange={(e) => setServiceTypeId(e.target.value)} style={{ flex: 2, minWidth: 140, background: C.char, color: C.parch, border: `1px solid ${C.line}`, borderRadius: 8, padding: "9px 10px", fontFamily: font.body }}>
        <option value="">Renewing service…</option>
        {renewable.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      {assets.length > 0 && (
        <select value={assetId} onChange={(e) => setAssetId(e.target.value)} style={{ flex: 1, minWidth: 120, background: C.char, color: C.parch, border: `1px solid ${C.line}`, borderRadius: 8, padding: "9px 10px", fontFamily: font.body }}>
          <option value="">Whole client</option>
          {assets.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
        </select>
      )}
      <Input placeholder="Interval (months)" inputMode="numeric" value={intervalMonths} onChange={(e) => setIntervalMonths(e.target.value)} style={{ flex: 1, minWidth: 100 }} />
      <Btn kind="dark" type="submit">+ Track renewal</Btn>
    </form>
  );
}

function JobForm({ clientId, assets, serviceTypes, workers, onAdded }) {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [assetId, setAssetId] = useState("");
  const [serviceTypeIds, setServiceTypeIds] = useState([]);
  const [hours, setHours] = useState("");
  const [price, setPrice] = useState("");
  const [suggested, setSuggested] = useState(null);
  const [workerIds, setWorkerIds] = useState([]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!serviceTypeIds.length) { setSuggested(null); return; }
    const asset = assets.find((a) => a.id === assetId);
    api.post("/jobs/suggest-price", { serviceTypeIds, hours: Number(hours) || 0, size: Number(asset?.meta?.size) || 0 })
      .then((r) => setSuggested(r.total))
      .catch(() => setSuggested(null));
  }, [serviceTypeIds, hours, assetId]); // eslint-disable-line react-hooks/exhaustive-deps

  const add = async (e) => {
    e.preventDefault();
    if (!date || !serviceTypeIds.length) return;
    await api.post("/jobs", {
      clientId, assetId: assetId || undefined, date, serviceTypeIds, hours: Number(hours) || 0,
      price: price !== "" ? Number(price) : undefined, workerIds, notes,
    });
    setServiceTypeIds([]); setHours(""); setPrice(""); setWorkerIds([]); setNotes("");
    onAdded();
  };

  return (
    <form onSubmit={add} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Row2>
        <div><Label>Date</Label><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></div>
        {assets.length > 0 && (
          <div>
            <Label>Asset</Label>
            <select value={assetId} onChange={(e) => setAssetId(e.target.value)} style={{ width: "100%", background: C.char, color: C.parch, border: `1px solid ${C.line}`, borderRadius: 8, padding: "10px 12px", fontFamily: font.body }}>
              <option value="">Whole client</option>
              {assets.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
            </select>
          </div>
        )}
      </Row2>
      <div>
        <Label>Service(s) performed</Label>
        <MultiPicker value={serviceTypeIds} onChange={setServiceTypeIds} options={serviceTypes.map((s) => ({ value: s.id, label: s.name }))} placeholder="Pick a service…" />
      </div>
      <Row2>
        <div><Label>Hours (if hourly)</Label><Input inputMode="decimal" value={hours} onChange={(e) => setHours(e.target.value)} /></div>
        <div>
          <Label>Price {suggested != null && <span style={{ color: C.brass, fontWeight: 400 }}>(suggested {money(suggested)})</span>}</Label>
          <Input inputMode="decimal" placeholder={suggested != null ? String(suggested) : "0.00"} value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
      </Row2>
      <div>
        <Label>Workers</Label>
        <MultiPicker value={workerIds} onChange={setWorkerIds} options={workers.map((w) => ({ value: w.id, label: w.name }))} placeholder="Assign worker…" />
      </div>
      <div><Label>Notes</Label><Input value={notes} onChange={(e) => setNotes(e.target.value)} /></div>
      <Btn type="submit">Log job</Btn>
    </form>
  );
}

export default function ClientDetail() {
  const { id } = useParams();
  const [client, setClient] = useState(null);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [open, setOpen] = useState({ assets: true, recurring: true, jobs: true });
  const [error, setError] = useState("");

  const load = useCallback(() => {
    Promise.all([
      api.get(`/clients/${id}`),
      api.get("/service-types"),
      api.get("/workers").catch(() => []),
    ]).then(([c, st, w]) => { setClient(c); setServiceTypes(st); setWorkers(w); }).catch((e) => setError(e.message));
  }, [id]);
  useEffect(() => { load(); }, [load]);

  if (error) return <div style={{ color: C.red }}>{error}</div>;
  if (!client) return <div style={{ color: C.parchDim }}>Loading…</div>;

  const stName = (i) => serviceTypes.find((s) => s.id === i)?.name || "Service";
  const toggle = (k) => setOpen((o) => ({ ...o, [k]: !o[k] }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div>
        <Link to="/clients" style={{ color: C.brass, fontSize: 13, textDecoration: "none" }}>← Clients</Link>
        <div style={{ fontFamily: font.display, fontSize: 26, color: C.ember, marginTop: 4 }}>{client.name}</div>
        {client.address && <div style={{ color: C.parchDim, fontSize: 13 }}>{client.address}</div>}
      </div>

      <Section title="Assets" open={open.assets} onToggle={() => toggle("assets")} badge={client.assets.length ? `${client.assets.length}` : null}>
        <AssetForm clientId={id} onAdded={load} />
        {client.assets.map((a) => (
          <div key={a.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderTop: `1px solid ${C.line}` }}>
            <span>{a.label}{a.kind ? ` · ${a.kind}` : ""}{a.meta?.size ? ` · ${a.meta.size}` : ""}</span>
          </div>
        ))}
      </Section>

      <Section title="Renewing services" open={open.recurring} onToggle={() => toggle("recurring")} badge={client.recurringServices.length ? `${client.recurringServices.length}` : null}>
        <RecurringServiceForm clientId={id} assets={client.assets} serviceTypes={serviceTypes} onAdded={load} />
        {client.recurringServices.map((r) => {
          const due = r.nextDueDate ? new Date(r.nextDueDate) : null;
          const overdue = due && due < new Date();
          const soon = due && !overdue && due < new Date(Date.now() + 30 * 86400000);
          return (
            <div key={r.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderTop: `1px solid ${C.line}` }}>
              <span>{r.serviceType.name}{r.asset ? ` — ${r.asset.label}` : ""} <span style={{ color: C.parchDim }}>every {r.intervalMonths}mo</span></span>
              {due && <Pill color={overdue ? C.red : soon ? C.ember : C.moss}>{overdue ? "Overdue" : soon ? "Due soon" : "Due"} {due.toLocaleDateString()}</Pill>}
            </div>
          );
        })}
      </Section>

      <Section title="Jobs" open={open.jobs} onToggle={() => toggle("jobs")} badge={client.jobs.length ? `${client.jobs.length}` : null}>
        <JobForm clientId={id} assets={client.assets} serviceTypes={serviceTypes} workers={workers} onAdded={load} />
        {client.jobs.map((j) => (
          <div key={j.id} style={{ padding: "10px 0", borderTop: `1px solid ${C.line}`, display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontWeight: 700 }}>{new Date(j.date).toLocaleDateString()} — {(j.serviceTypeIds || []).map(stName).join(", ")}</div>
              {j.notes && <div style={{ color: C.parchDim, fontSize: 12 }}>{j.notes}</div>}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontFamily: font.display, color: C.ember }}>{money(j.price)}</span>
              <Pill color={j.paid ? C.moss : C.red}>{j.paid ? "Paid" : "Unpaid"}</Pill>
            </div>
          </div>
        ))}
        {client.jobs.length === 0 && <div style={{ color: C.parchDim, fontSize: 13 }}>No jobs logged yet.</div>}
      </Section>
    </div>
  );
}
