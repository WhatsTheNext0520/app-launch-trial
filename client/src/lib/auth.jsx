import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { api, getToken, setToken } from "./api.js";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [bootstrapNeeded, setBootstrapNeeded] = useState(false);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!getToken()) {
      const status = await api.get("/auth/bootstrap-status").catch(() => ({ needed: false }));
      setBootstrapNeeded(status.needed);
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const me = await api.get("/auth/me");
      setUser(me);
    } catch {
      setToken(null);
      setUser(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const login = async (username, password) => {
    const { token, user } = await api.post("/auth/login", { username, password });
    setToken(token);
    setUser(user);
  };

  const bootstrap = async (username, password) => {
    const { token, user } = await api.post("/auth/bootstrap", { username, password });
    setToken(token);
    setUser(user);
  };

  const logout = () => { setToken(null); setUser(null); refresh(); };

  const changePassword = async (oldPassword, newPassword) => {
    const updated = await api.post("/auth/change-password", { oldPassword, newPassword });
    setUser(updated);
  };

  const can = (perm) => !!user && (user.role === "admin" || !!user.permissions?.[perm]);

  return (
    <AuthCtx.Provider value={{ user, loading, bootstrapNeeded, login, bootstrap, logout, changePassword, can, isAdmin: user?.role === "admin" }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
