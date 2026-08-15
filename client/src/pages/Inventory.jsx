import React, { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { Card, Input, Btn, Label, Row2, ConfirmBtn, Pill } from "../components/ui.jsx";
import { C, font, money } from "../theme.js";

const EMPTY = { name: "", qty: "", price: "", lowAt: "", category: "" };

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");

  const load = () => api.get("/inventory").then(setItems).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const save = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/inventory", form);
      setForm(EMPTY);
      load();
    } catch (e2) { setError(e2.message); }
  };
  const remove = async (id) => { await api.del(`/inventory/${id}`); load(); };
  const setQty = async (id, qty) => { await api.patch(`/inventory/${id}`, { qty }); load(); };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontFamily: font.display, fontSize: 24, color: C.ember }}>Inventory</div>

      <Card>
        <form onSubmit={save} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Row2>
            <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
            <div><Label>Category</Label><Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></div>
          </Row2>
          <Row2>
            <div><Label>Qty on hand</Label><Input inputMode="decimal" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} /></div>
            <div><Label>Price each</Label><Input inputMode="decimal" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></div>
            <div><Label>Low-stock at</Label><Input inputMode="decimal" value={form.lowAt} onChange={(e) => setForm({ ...form, lowAt: e.target.value })} /></div>
          </Row2>
          {error && <div style={{ color: C.red, fontSize: 13 }}>{error}</div>}
          <Btn type="submit">+ Add item</Btn>
        </form>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
        {items.map((it) => {
          const low = it.qty <= it.lowAt;
          return (
            <Card key={it.id}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ fontWeight: 800 }}>{it.name}</div>
                <ConfirmBtn label="Delete" style={{ padding: "3px 8px", fontSize: 11 }} onConfirm={() => remove(it.id)} />
              </div>
              {it.category && <div style={{ color: C.brass, fontSize: 12 }}>{it.category}</div>}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                <Input inputMode="decimal" value={it.qty} onChange={(e) => setQty(it.id, e.target.value)} style={{ width: 70 }} />
                <span style={{ color: C.parchDim, fontSize: 13 }}>on hand · {money(it.price)} ea</span>
              </div>
              {low && <div style={{ marginTop: 8 }}><Pill color={C.red}>Low stock</Pill></div>}
            </Card>
          );
        })}
        {items.length === 0 && <div style={{ color: C.parchDim }}>No inventory items yet.</div>}
      </div>
    </div>
  );
}
