import React, { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { Card, Btn, Label, Select, Pill, MultiPicker } from "../components/ui.jsx";
import { C, font, money } from "../theme.js";

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [clients, setClients] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [clientId, setClientId] = useState("");
  const [jobIds, setJobIds] = useState([]);
  const [error, setError] = useState("");

  const load = () => api.get("/invoices").then(setInvoices).catch((e) => setError(e.message));
  useEffect(() => { load(); api.get("/clients").then(setClients).catch(() => {}); }, []);

  useEffect(() => {
    setJobIds([]);
    if (!clientId) return setJobs([]);
    api.get(`/jobs?clientId=${clientId}`).then((all) => setJobs(all.filter((j) => !j.paid && !j.invoiceNumber))).catch(() => setJobs([]));
  }, [clientId]);

  const build = async () => {
    if (!clientId || !jobIds.length) return;
    setError("");
    try {
      await api.post("/invoices/from-jobs", { clientId, jobIds });
      setClientId(""); setJobIds([]);
      load();
    } catch (e) { setError(e.message); }
  };

  const markPaid = async (id) => { await api.patch(`/invoices/${id}`, { status: "paid" }); load(); };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontFamily: font.display, fontSize: 24, color: C.ember }}>Invoices</div>

      <Card>
        <div style={{ fontWeight: 800, marginBottom: 10 }}>Build an invoice from unpaid jobs</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div>
            <Label>Client</Label>
            <Select value={clientId} onChange={(e) => setClientId(e.target.value)} options={[{ value: "", label: "Pick a client…" }, ...clients.map((c) => ({ value: c.id, label: c.name }))]} />
          </div>
          {clientId && (
            jobs.length ? (
              <div>
                <Label>Unpaid jobs</Label>
                <MultiPicker value={jobIds} onChange={setJobIds} options={jobs.map((j) => ({ value: j.id, label: `${new Date(j.date).toLocaleDateString()} — ${money(j.price)}` }))} placeholder="Pick a job…" />
              </div>
            ) : <div style={{ color: C.parchDim, fontSize: 13 }}>No unbilled jobs for this client.</div>
          )}
          {error && <div style={{ color: C.red, fontSize: 13 }}>{error}</div>}
          <Btn disabled={!jobIds.length} onClick={build}>Create invoice</Btn>
        </div>
      </Card>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {invoices.map((inv) => {
          const total = (inv.lines || []).reduce((s, l) => s + (Number(l.amount) || 0), 0);
          return (
            <Card key={inv.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div>
                <div style={{ fontWeight: 800 }}>{inv.number} — {inv.client?.name}</div>
                <div style={{ color: C.parchDim, fontSize: 12 }}>{(inv.lines || []).length} line(s) · {new Date(inv.createdAt).toLocaleDateString()}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontFamily: font.display, color: C.ember, fontSize: 18 }}>{money(total)}</span>
                <Pill color={inv.status === "paid" ? C.moss : C.red}>{inv.status}</Pill>
                {inv.status !== "paid" && <Btn kind="dark" style={{ padding: "6px 10px", fontSize: 12 }} onClick={() => markPaid(inv.id)}>Mark paid</Btn>}
              </div>
            </Card>
          );
        })}
        {invoices.length === 0 && <div style={{ color: C.parchDim }}>No invoices yet.</div>}
      </div>
    </div>
  );
}
