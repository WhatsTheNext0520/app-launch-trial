import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api.js";
import { Card, Input, Btn, Label, TextArea } from "../components/ui.jsx";
import { C, font } from "../theme.js";

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [q, setQ] = useState("");
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", address: "", phone: "", notes: "" });
  const [error, setError] = useState("");

  const load = () => api.get("/clients").then(setClients).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/clients", form);
      setForm({ name: "", address: "", phone: "", notes: "" });
      setAdding(false);
      load();
    } catch (e2) { setError(e2.message); }
  };

  const filtered = clients.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div style={{ fontFamily: font.display, fontSize: 24, color: C.ember }}>Clients</div>
        <Btn onClick={() => setAdding((a) => !a)}>{adding ? "Cancel" : "+ New client"}</Btn>
      </div>

      {adding && (
        <Card>
          <form onSubmit={create} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required autoFocus /></div>
            <div><Label>Address</Label><Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
            <div><Label>Phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div><Label>Notes</Label><TextArea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
            {error && <div style={{ color: C.red, fontSize: 13 }}>{error}</div>}
            <Btn type="submit">Save client</Btn>
          </form>
        </Card>
      )}

      <Input placeholder="Search clients…" value={q} onChange={(e) => setQ(e.target.value)} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
        {filtered.map((c) => (
          <Link key={c.id} to={`/clients/${c.id}`} style={{ textDecoration: "none" }}>
            <Card style={{ cursor: "pointer" }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: C.parch }}>{c.name}</div>
              {c.address && <div style={{ color: C.parchDim, fontSize: 13, marginTop: 4 }}>{c.address}</div>}
              <div style={{ color: C.brass, fontSize: 12, marginTop: 8 }}>
                {c.assets?.length || 0} asset{c.assets?.length === 1 ? "" : "s"} · {c._count?.jobs || 0} job{c._count?.jobs === 1 ? "" : "s"}
              </div>
            </Card>
          </Link>
        ))}
        {filtered.length === 0 && <div style={{ color: C.parchDim }}>No clients yet.</div>}
      </div>
    </div>
  );
}
