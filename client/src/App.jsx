import React, { useState } from "react";
import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./lib/auth.jsx";
import Login from "./pages/Login.jsx";
import DashboardPage from "./pages/dashboard/DashboardPage.jsx";
import Clients from "./pages/Clients.jsx";
import ClientDetail from "./pages/ClientDetail.jsx";
import Calendar from "./pages/Calendar.jsx";
import Invoices from "./pages/Invoices.jsx";
import Inventory from "./pages/Inventory.jsx";
import ServiceCatalog from "./pages/ServiceCatalog.jsx";
import Payroll from "./pages/Payroll.jsx";
import Users from "./pages/Users.jsx";
import Account from "./pages/Account.jsx";
import { C, font } from "./theme.js";

const NAV = [
  { to: "/", label: "Dashboard", perm: null },
  { to: "/clients", label: "Clients", perm: "clients" },
  { to: "/calendar", label: "Calendar", perm: "calendar" },
  { to: "/invoices", label: "Invoices", perm: "invoices" },
  { to: "/inventory", label: "Inventory", perm: "inventory" },
  { to: "/service-catalog", label: "Service Catalog", perm: "clients" },
  { to: "/payroll", label: "Payroll", perm: "payroll" },
];

function Shell() {
  const { user, can, isAdmin, logout } = useAuth();
  const location = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const items = NAV.filter((n) => !n.perm || can(n.perm));

  return (
    <div style={{ minHeight: "100vh", display: "flex" }}>
      <aside style={{
        width: 220, background: C.bark, borderRight: `1px solid ${C.line}`, padding: 16,
        display: navOpen ? "flex" : undefined, flexDirection: "column", gap: 4, position: "sticky", top: 0, height: "100vh",
      }} className="sidebar">
        <div style={{ fontFamily: font.display, fontSize: 22, color: C.ember, marginBottom: 18 }}>ServiceHub</div>
        {items.map((n) => {
          const active = location.pathname === n.to || (n.to !== "/" && location.pathname.startsWith(n.to));
          return (
            <Link key={n.to} to={n.to} onClick={() => setNavOpen(false)} style={{
              display: "block", padding: "10px 12px", borderRadius: 8, textDecoration: "none",
              background: active ? C.ember : "transparent", color: active ? "#201406" : C.parch,
              fontWeight: 700, fontSize: 14,
            }}>{n.label}</Link>
          );
        })}
        {isAdmin && (
          <Link to="/users" onClick={() => setNavOpen(false)} style={{
            display: "block", padding: "10px 12px", borderRadius: 8, textDecoration: "none",
            background: location.pathname === "/users" ? C.ember : "transparent",
            color: location.pathname === "/users" ? "#201406" : C.parch, fontWeight: 700, fontSize: 14,
          }}>Users</Link>
        )}
        <div style={{ flex: 1 }} />
        <Link to="/account" onClick={() => setNavOpen(false)} style={{ color: C.parchDim, fontSize: 13, textDecoration: "none", padding: "10px 12px" }}>
          {user?.username} ({user?.role})
        </Link>
        <button onClick={logout} style={{
          background: "transparent", border: `1px solid ${C.line}`, color: C.parchDim, borderRadius: 8,
          padding: "9px 12px", fontFamily: font.body, fontWeight: 700, fontSize: 13, cursor: "pointer",
        }}>Log out</button>
      </aside>

      <main style={{ flex: 1, padding: 24, maxWidth: 1400, margin: "0 auto", width: "100%" }}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/clients" element={can("clients") ? <Clients /> : <Denied />} />
          <Route path="/clients/:id" element={can("clients") ? <ClientDetail /> : <Denied />} />
          <Route path="/calendar" element={can("calendar") ? <Calendar /> : <Denied />} />
          <Route path="/invoices" element={can("invoices") ? <Invoices /> : <Denied />} />
          <Route path="/inventory" element={can("inventory") ? <Inventory /> : <Denied />} />
          <Route path="/service-catalog" element={can("clients") ? <ServiceCatalog /> : <Denied />} />
          <Route path="/payroll" element={can("payroll") ? <Payroll /> : <Denied />} />
          <Route path="/users" element={isAdmin ? <Users /> : <Denied />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function Denied() {
  return <div style={{ color: C.parchDim }}>You don't have permission to view this page.</div>;
}

function Root() {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: C.parchDim }}>Loading…</div>;
  if (!user) return <Login />;
  return <Shell />;
}

export default function App() {
  return (
    <AuthProvider>
      <Root />
    </AuthProvider>
  );
}
