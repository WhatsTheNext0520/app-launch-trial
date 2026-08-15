import React, { useEffect, useState } from "react";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/api.js";
import { Card, Input, Btn, Label, Row2, ConfirmBtn, Stat } from "../components/ui.jsx";
import { C, font, money } from "../theme.js";

export default function Payroll() {
  const { isAdmin } = useAuth();
  const [workers, setWorkers] = useState([]);
  const [settings, setSettings] = useState(null);
  const [split, setSplit] = useState([]);
  const [newWorker, setNewWorker] = useState({ name: "", hourlyRate: "" });
  const [error, setError] = useState("");

  const load = () => {
    api.get("/workers").then(setWorkers).catch((e) => setError(e.message));
    api.get("/payroll-settings").then(setSettings).catch(() => {});
    api.get("/stats/revenue_by_worker?range=30d").then((r) => setSplit(r.series || [])).catch(() => {});
  };
  useEffect(() => { load(); }, []);

  const addWorker = async (e) => {
    e.preventDefault();
    if (!newWorker.name) return;
    await api.post("/workers", { name: newWorker.name, hourlyRate: Number(newWorker.hourlyRate) || 0 });
    setNewWorker({ name: "", hourlyRate: "" });
    load();
  };
  const updateWorker = async (id, patch) => { await api.patch(`/workers/${id}`, patch); load(); };
  const removeWorker = async (id) => { await api.del(`/workers/${id}`); load(); };
  const saveSettings = async (e) => {
    e.preventDefault();
    const updated = await api.patch("/payroll-settings", settings);
    setSettings(updated);
  };

  const totalFor = (id) => split.find((s) => s.name === workers.find((w) => w.id === id)?.name)?.value || 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontFamily: font.display, fontSize: 24, color: C.ember }}>Payroll</div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {split.map((s) => <Stat key={s.name} label={`${s.name} — last 30 days`} value={money(s.value)} />)}
      </div>

      <Card>
        <div style={{ fontWeight: 800, marginBottom: 10 }}>Workers</div>
        {workers.map((w) => (
          <div key={w.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderTop: `1px solid ${C.line}` }}>
            <span style={{ flex: 1 }}>{w.name}</span>
            {isAdmin ? (
              <Input inputMode="decimal" value={w.hourlyRate} onChange={(e) => updateWorker(w.id, { hourlyRate: e.target.value })} style={{ width: 90 }} />
            ) : <span>{money(w.hourlyRate)}/hr</span>}
            <span style={{ color: C.parchDim, fontSize: 12 }}>/hr</span>
            {isAdmin && <ConfirmBtn label="Remove" style={{ padding: "4px 8px", fontSize: 11 }} onConfirm={() => removeWorker(w.id)} />}
          </div>
        ))}
        {isAdmin && (
          <form onSubmit={addWorker} style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <Input placeholder="Worker name" value={newWorker.name} onChange={(e) => setNewWorker({ ...newWorker, name: e.target.value })} style={{ flex: 2 }} />
            <Input placeholder="Hourly rate" inputMode="decimal" value={newWorker.hourlyRate} onChange={(e) => setNewWorker({ ...newWorker, hourlyRate: e.target.value })} style={{ flex: 1 }} />
            <Btn kind="dark" type="submit">+ Add</Btn>
          </form>
        )}
      </Card>

      {settings && (
        <Card>
          <div style={{ fontWeight: 800, marginBottom: 10 }}>Pay split settings</div>
          <div style={{ color: C.parchDim, fontSize: 13, marginBottom: 10 }}>Applied to flat/tiered-priced jobs. Hourly-priced jobs pay workers their hourly rate directly instead.</div>
          <form onSubmit={saveSettings} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Row2>
              <div><Label>Both workers assigned (%)</Label><Input disabled={!isAdmin} inputMode="decimal" value={settings.bothRate} onChange={(e) => setSettings({ ...settings, bothRate: e.target.value })} /></div>
              <div><Label>Solo worker (%)</Label><Input disabled={!isAdmin} inputMode="decimal" value={settings.soloRate} onChange={(e) => setSettings({ ...settings, soloRate: e.target.value })} /></div>
              <div><Label>Management (%)</Label><Input disabled={!isAdmin} inputMode="decimal" value={settings.mgmtRate} onChange={(e) => setSettings({ ...settings, mgmtRate: e.target.value })} /></div>
            </Row2>
            {isAdmin && <Btn type="submit" style={{ alignSelf: "flex-start" }}>Save split settings</Btn>}
          </form>
        </Card>
      )}
    </div>
  );
}
