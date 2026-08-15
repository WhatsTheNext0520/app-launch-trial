import React, { useState } from "react";
import { useAuth } from "../lib/auth.jsx";
import { Card, Input, Btn, Label } from "../components/ui.jsx";
import { C, font } from "../theme.js";

export default function Account() {
  const { user, changePassword } = useAuth();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr(""); setMsg("");
    try {
      await changePassword(oldPassword, newPassword);
      setMsg("Password updated.");
      setOldPassword(""); setNewPassword("");
    } catch (e2) {
      setErr(e2.message);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 420 }}>
      <div style={{ fontFamily: font.display, fontSize: 24, color: C.ember }}>Account</div>
      <Card>
        <div style={{ marginBottom: 12, color: C.parchDim, fontSize: 14 }}>
          {user?.username} — <span style={{ color: C.brass, textTransform: "uppercase", fontSize: 12, fontWeight: 700 }}>{user?.role}</span>
        </div>
        {user?.mustChangePassword && (
          <div style={{ color: C.ember, fontSize: 13, marginBottom: 12 }}>Your password was reset by an admin — please set a new one.</div>
        )}
        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div><Label>Current password</Label><Input type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} required /></div>
          <div><Label>New password</Label><Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required minLength={8} /></div>
          {err && <div style={{ color: C.red, fontSize: 13 }}>{err}</div>}
          {msg && <div style={{ color: C.moss, fontSize: 13 }}>{msg}</div>}
          <Btn type="submit">Update password</Btn>
        </form>
      </Card>
    </div>
  );
}
