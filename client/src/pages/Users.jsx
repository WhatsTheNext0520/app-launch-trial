import React, { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { Card, Input, Btn, Label, Select, ConfirmBtn, Pill } from "../components/ui.jsx";
import { C, font } from "../theme.js";

const PERM_KEYS = ["clients", "calendar", "invoices", "inventory", "reports", "payroll"];

function UserRow({ u, onChange, onDelete }) {
  const [resetPw, setResetPw] = useState("");
  const togglePerm = (k) => onChange(u.id, { permissions: { ...u.permissions, [k]: !u.permissions?.[k] } });
  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <div style={{ fontWeight: 800 }}>{u.username}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Select value={u.role} onChange={(e) => onChange(u.id, { role: e.target.value })} style={{ width: 120 }}
            options={[{ value: "user", label: "User" }, { value: "admin", label: "Admin" }]} />
          <ConfirmBtn label="Delete" style={{ padding: "8px 10px", fontSize: 11 }} onConfirm={onDelete} />
        </div>
      </div>
      {u.role !== "admin" && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
          {PERM_KEYS.map((k) => (
            <button key={k} onClick={() => togglePerm(k)} style={{
              padding: "5px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700, textTransform: "uppercase",
              cursor: "pointer", border: `1px solid ${u.permissions?.[k] ? C.ember : C.line}`,
              background: u.permissions?.[k] ? C.ember : "transparent", color: u.permissions?.[k] ? "#201406" : C.parchDim,
            }}>{k}</button>
          ))}
        </div>
      )}
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 10 }}>
        <Input placeholder="New temp password" value={resetPw} onChange={(e) => setResetPw(e.target.value)} style={{ flex: 1 }} />
        <Btn kind="dark" style={{ fontSize: 12, padding: "8px 10px" }} disabled={resetPw.length < 8}
          onClick={() => { onChange(u.id, { resetPassword: resetPw }); setResetPw(""); }}>Reset password</Btn>
      </div>
      {u.mustChangePassword && <div style={{ marginTop: 8 }}><Pill color={C.brass}>Must change password</Pill></div>}
    </Card>
  );
}

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const load = () => api.get("/users").then(setUsers).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/users", { username: form.username, password: form.password, permissions: {} });
      setForm({ username: "", password: "" });
      load();
    } catch (e2) { setError(e2.message); }
  };

  const change = async (id, patch) => { await api.patch(`/users/${id}`, patch); load(); };
  const remove = async (id) => { await api.del(`/users/${id}`); load(); };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontFamily: font.display, fontSize: 24, color: C.ember }}>Users</div>

      <Card>
        <div style={{ fontWeight: 800, marginBottom: 10 }}>Create account</div>
        <form onSubmit={create} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Input placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} style={{ flex: 1, minWidth: 140 }} required />
          <Input placeholder="Temporary password (8+ chars)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} style={{ flex: 1, minWidth: 140 }} required minLength={8} />
          <Btn type="submit">Create</Btn>
        </form>
        {error && <div style={{ color: C.red, fontSize: 13, marginTop: 8 }}>{error}</div>}
      </Card>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {users.map((u) => (
          <UserRow key={u.id} u={u} onChange={change} onDelete={() => remove(u.id)} />
        ))}
      </div>
    </div>
  );
}
