import React, { useState } from "react";
import { useAuth } from "../lib/auth.jsx";
import { Card, Input, Btn, Label } from "../components/ui.jsx";
import { C, font } from "../theme.js";

export default function Login() {
  const { login, bootstrap, bootstrapNeeded } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (bootstrapNeeded && password !== confirm) return setError("Passwords don't match");
    setBusy(true);
    try {
      if (bootstrapNeeded) await bootstrap(username, password);
      else await login(username, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <Card style={{ width: 360, maxWidth: "100%" }}>
        <div style={{ fontFamily: font.display, fontSize: 28, color: C.ember, marginBottom: 4 }}>ServiceHub</div>
        <div style={{ color: C.parchDim, fontSize: 13, marginBottom: 18 }}>
          {bootstrapNeeded ? "First run — create the owner account" : "Sign in"}
        </div>
        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <Label>Username</Label>
            <Input value={username} onChange={(e) => setUsername(e.target.value)} autoFocus required />
          </div>
          <div>
            <Label>Password</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {bootstrapNeeded && (
            <div>
              <Label>Confirm password</Label>
              <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            </div>
          )}
          {error && <div style={{ color: C.red, fontSize: 13 }}>{error}</div>}
          <Btn type="submit" disabled={busy}>{bootstrapNeeded ? "Create owner account" : "Log in"}</Btn>
        </form>
      </Card>
    </div>
  );
}
