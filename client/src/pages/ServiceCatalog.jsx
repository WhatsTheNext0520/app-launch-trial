import React, { useEffect, useState } from "react";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/api.js";
import { Card, Input, Btn, Label, Select, Row2, ConfirmBtn, Pill } from "../components/ui.jsx";
import { C, font, money } from "../theme.js";

const EMPTY = { name: "", pricingMode: "flat", unitPrice: "", isRenewable: false, defaultIntervalMonths: "" };

function TierRuleEditor({ value, onChange }) {
  const rows = value && value.length ? value : [{ maxSize: "", price: "" }];
  const set = (i, patch) => onChange(rows.map((r, idx) => (idx === i ? { ...r, ...patch } : r)));
  const add = () => onChange([...rows, { maxSize: "", price: "" }]);
  const remove = (i) => onChange(rows.filter((_, idx) => idx !== i));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <Label>Size tiers (leave "up to" blank on the last row for the catch-all price)</Label>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Input placeholder="Up to size…" inputMode="decimal" value={r.maxSize} onChange={(e) => set(i, { maxSize: e.target.value })} />
          <Input placeholder="Price" inputMode="decimal" value={r.price} onChange={(e) => set(i, { price: e.target.value })} />
          <button onClick={() => remove(i)} style={{ background: "none", border: "none", color: C.red, cursor: "pointer", fontSize: 18 }}>×</button>
        </div>
      ))}
      <Btn kind="ghost" style={{ fontSize: 12, padding: "6px 10px" }} onClick={add} type="button">+ Add tier</Btn>
    </div>
  );
}

export default function ServiceCatalog() {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [tierRule, setTierRule] = useState([]);
  const [error, setError] = useState("");

  const load = () => api.get("/service-types").then(setItems).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const save = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const payload = {
        ...form,
        unitPrice: Number(form.unitPrice) || 0,
        defaultIntervalMonths: form.isRenewable && form.defaultIntervalMonths ? Number(form.defaultIntervalMonths) : undefined,
        tierRule: form.pricingMode === "tiered"
          ? tierRule.map((t) => ({ maxSize: t.maxSize === "" ? null : Number(t.maxSize), price: Number(t.price) || 0 }))
          : undefined,
      };
      await api.post("/service-types", payload);
      setForm(EMPTY); setTierRule([]);
      load();
    } catch (e2) { setError(e2.message); }
  };

  const remove = async (id) => { await api.del(`/service-types/${id}`); load(); };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontFamily: font.display, fontSize: 24, color: C.ember }}>Service Catalog</div>
      <div style={{ color: C.parchDim, fontSize: 13 }}>Define every service you offer and its price. Mark one as renewable to auto-track when clients are due again (e.g. Tank Wash every 6 months).</div>

      {isAdmin && (
        <Card>
          <form onSubmit={save} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Row2>
              <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
              <div>
                <Label>Pricing mode</Label>
                <Select value={form.pricingMode} onChange={(e) => setForm({ ...form, pricingMode: e.target.value })}
                  options={[{ value: "flat", label: "Flat rate" }, { value: "hourly", label: "Hourly" }, { value: "tiered", label: "Tiered by size" }]} />
              </div>
            </Row2>
            {form.pricingMode !== "tiered" ? (
              <div><Label>{form.pricingMode === "hourly" ? "Rate per hour" : "Price"}</Label><Input inputMode="decimal" value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: e.target.value })} /></div>
            ) : (
              <TierRuleEditor value={tierRule} onChange={setTierRule} />
            )}
            <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
              <input type="checkbox" checked={form.isRenewable} onChange={(e) => setForm({ ...form, isRenewable: e.target.checked })} />
              Renewing service (tracks a due date per client)
            </label>
            {form.isRenewable && (
              <div><Label>Default interval (months)</Label><Input inputMode="numeric" value={form.defaultIntervalMonths} onChange={(e) => setForm({ ...form, defaultIntervalMonths: e.target.value })} /></div>
            )}
            {error && <div style={{ color: C.red, fontSize: 13 }}>{error}</div>}
            <Btn type="submit">Save service type</Btn>
          </form>
        </Card>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
        {items.map((s) => (
          <Card key={s.id}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div style={{ fontWeight: 800 }}>{s.name}</div>
              {isAdmin && <ConfirmBtn label="Delete" style={{ padding: "3px 8px", fontSize: 11 }} onConfirm={() => remove(s.id)} />}
            </div>
            <div style={{ color: C.brass, fontSize: 12, textTransform: "uppercase", marginTop: 4 }}>{s.pricingMode}</div>
            <div style={{ color: C.parch, fontFamily: font.display, fontSize: 18, marginTop: 6 }}>
              {s.pricingMode === "tiered" ? (s.tierRule || []).map((t) => `${money(t.price)}${t.maxSize ? ` ≤${t.maxSize}` : "+"}`).join(" / ") : money(s.unitPrice) + (s.pricingMode === "hourly" ? "/hr" : "")}
            </div>
            {s.isRenewable && <Pill color={C.moss}>Renews every {s.defaultIntervalMonths}mo</Pill>}
          </Card>
        ))}
      </div>
    </div>
  );
}
