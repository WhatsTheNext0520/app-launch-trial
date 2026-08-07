import React, { useState, useEffect, useRef, useMemo } from "react";

const LOGO = "data:image/jpeg;base64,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";

const C = {
  char: "#1E1710", bark: "#33281B", bark2: "#42331F",
  parch: "#F0E7D2", parchDim: "#C9BBA0",
  ember: "#E07B1F", emberDeep: "#B35C10",
  brass: "#B08D57", moss: "#6B7B4F", red: "#C24B3A", line: "#4A3A24",
};
const font = {
  display: "'Alfa Slab One', 'Rockwell', serif",
  body: "'Barlow', -apple-system, 'Segoe UI', sans-serif",
};
const DEFAULT_SETTINGS = { bothRate: 0.3, soloRate: 0.6, mgmtRate: 0.1 };
const DEFAULT_PRICES = {
  wash1: 50, wash2: 65, wash3: 80, wash4: 150,
  paint1: 100, paint2: 200, paint3: 400, paintHr: 50,
  heavyHr: 30, sticker: 75,
};
const tier = (size, a, b, c, d) => (size < 500 ? a : size <= 1250 ? b : size <= 2500 ? c : d);
const KEY = "meekersmayhem-data";
const WORK_OPTIONS = ["Wash", "Light Prep", "Heavy Prep", "Paint Kem Bond", "Paint Enamel", "Sticker"];
const CONDITIONS = ["", "Good", "Fair", "Poor", "N/A"];

const todayLocal = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "1") return resolve();
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("load failed")));
      return;
    }
    const el = document.createElement("script");
    el.src = src;
    el.onload = () => { el.dataset.loaded = "1"; resolve(); };
    el.onerror = () => reject(new Error("load failed"));
    document.head.appendChild(el);
  });
}

async function ensurePdfLibs() {
  if (!window.html2canvas) {
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");
  }
  if (!window.jspdf || !window.jspdf.jsPDF) {
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
  }
  if (!window.html2canvas || !window.jspdf || !window.jspdf.jsPDF) {
    throw new Error("PDF libraries unavailable");
  }
}

const money = (n) =>
  "$" + (Math.round((n + Number.EPSILON) * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// compress an uploaded image to a small base64 JPEG so it fits in storage
function fileToSmallJpeg(file, maxDim = 1000, quality = 0.6) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("image failed"));
      img.onload = () => {
        let { width, height } = img;
        if (width > height && width > maxDim) { height = (height * maxDim) / width; width = maxDim; }
        else if (height > maxDim) { width = (width * maxDim) / height; height = maxDim; }
        const canvas = document.createElement("canvas");
        canvas.width = width; canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function suggestPrice(v, size, P, specialty = []) {
  const hrs = Number(v.hours) || 0;
  const wd = v.workDone || [];
  const has = (x) => wd.includes(x);
  let total = 0;
  const parts = [];
  for (const s of specialty) {
    if (has(s.name)) { const val = Number(s.price) || 0; total += val; parts.push(s.name + " $" + val); }
  }
  if (has("Wash") || has("Light Prep")) {
    const val = size > 0 ? tier(size, P.wash1, P.wash2, P.wash3, P.wash4) : P.wash1;
    total += val; parts.push("Wash/Light Prep $" + val);
  }
  if (has("Paint Kem Bond")) {
    if (size > 2500) { const val = (P.paintHr * hrs) / 2; total += val; parts.push(`Paint T&M half ${hrs}h $` + val); }
    else { const full = size > 0 ? tier(size, P.paint1, P.paint2, P.paint3, P.paint3) : P.paint1; const val = full / 2; total += val; parts.push("Paint (Kem Bond half) $" + val); }
  }
  if (has("Paint Enamel")) {
    if (size > 2500) { const val = (P.paintHr * hrs) / 2; total += val; parts.push(`Paint T&M half ${hrs}h $` + val); }
    else { const full = size > 0 ? tier(size, P.paint1, P.paint2, P.paint3, P.paint3) : P.paint1; const val = full / 2; total += val; parts.push("Top coat (enamel half) $" + val); }
  }
  if (has("Heavy Prep")) { const val = P.heavyHr * hrs; total += val; parts.push(`Heavy Prep ${hrs}h $` + val + " + materials"); }
  if (has("Sticker")) { total += P.sticker; parts.push("Sticker $" + P.sticker); }
  return { total, parts };
}

// Price a multi-tank visit: each tankWork entry { tankId, workDone, hours } priced by its tank's size, summed.
function suggestMultiPrice(tankWorks, tanks, P, specialty = []) {
  let total = 0;
  const lines = [];
  for (const tw of (tankWorks || [])) {
    const tank = (tanks || []).find((t) => t.id === tw.tankId);
    if (!tank) continue;
    if (!(tw.workDone || []).length) continue;
    const { total: subtotal, parts } = suggestPrice({ workDone: tw.workDone, hours: tw.hours }, Number(tank.tankSize) || 0, P, specialty);
    total += subtotal;
    lines.push({ tankId: tank.id, label: tank.label || "Tank", subtotal, parts });
  }
  return { total, lines };
}

function splitVisit(v, s) {
  const p = Number(v.price) || 0;
  let isaac = 0, isaiah = 0;
  if (v.workers === "Both") { isaac = p * s.bothRate; isaiah = p * s.bothRate; }
  else if (v.workers === "Isaac") isaac = p * s.soloRate;
  else if (v.workers === "Isaiah") isaiah = p * s.soloRate;
  const mgmt = p * s.mgmtRate;
  return { isaac, isaiah, mgmt, business: p - isaac - isaiah - mgmt };
}

const workText = (v) => (Array.isArray(v.workDone) && v.workDone.length ? v.workDone.join("; ") : (v.work || ""));

// Sum of custom-job / inventory extra lines on a visit
const extrasTotal = (v) => (v.extras || []).reduce((t, e) => t + (Number(e.amount) || 0) * (Number(e.qty) || 1), 0);
// The part of extras that actually bills the customer / counts toward pay.
// Custom jobs always count. Inventory items count only on a heavy-prep visit. Manual materials count on heavy prep.
const isHeavyPrep = (v) => {
  const wd = v.workDone || [];
  if (wd.includes("Heavy Prep")) return true;
  // multi-tank: any tank with heavy prep
  return (v.tankWorks || []).some((tw) => (tw.workDone || []).includes("Heavy Prep"));
};
const billableExtras = (v) => {
  const heavy = isHeavyPrep(v);
  let t = 0;
  for (const e of (v.extras || [])) {
    const line = (Number(e.amount) || 0) * (Number(e.qty) || 1);
    if (e.kind === "inventory") { if (heavy) t += line; }
    else t += line; // custom jobs (and any priced non-inventory line) always count
  }
  if (heavy) t += Number(v.materials) || 0;
  return t;
};
// Text summary of extras for cards and "what was done"
const extrasText = (v) => (v.extras || []).map((e) => e.desc + (Number(e.qty) > 1 ? " x" + e.qty : "")).join("; ");

// ---------- shared UI ----------
const Card = ({ children, style, onClick }) => (
  <div onClick={onClick} style={{ background: C.bark, border: `1px solid ${C.line}`, borderRadius: 10, padding: 14, ...style }}>{children}</div>
);
const Label = ({ children }) => (
  <div style={{ fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase", color: C.brass, fontWeight: 700, marginBottom: 4 }}>{children}</div>
);
const Input = (props) => (
  <input {...props} style={{
    width: "100%", boxSizing: "border-box", background: C.char, color: C.parch,
    border: `1px solid ${C.line}`, borderRadius: 8, padding: "10px 12px",
    fontSize: 16, fontFamily: font.body, outline: "none", ...props.style,
  }} />
);
const TextArea = (props) => (
  <textarea {...props} rows={props.rows || 3} style={{
    width: "100%", boxSizing: "border-box", background: C.char, color: C.parch,
    border: `1px solid ${C.line}`, borderRadius: 8, padding: "10px 12px",
    fontSize: 16, fontFamily: font.body, outline: "none", resize: "vertical", ...props.style,
  }} />
);
const Select = ({ options, ...props }) => (
  <select {...props} style={{
    width: "100%", boxSizing: "border-box", background: C.char, color: C.parch,
    border: `1px solid ${C.line}`, borderRadius: 8, padding: "10px 12px",
    fontSize: 16, fontFamily: font.body, outline: "none", ...props.style,
  }}>
    {options.map((o) => <option key={o} value={o}>{o === "" ? "—" : o}</option>)}
  </select>
);
const Btn = ({ children, kind = "ember", style, ...rest }) => (
  <button {...rest} style={{
    background: kind === "ember" ? C.ember : kind === "ghost" ? "transparent" : C.bark2,
    color: kind === "ember" ? "#201406" : C.parch,
    border: kind === "ghost" ? `1px solid ${C.line}` : "none",
    borderRadius: 8, padding: "11px 16px", fontWeight: 800, fontSize: 15,
    fontFamily: font.body, letterSpacing: 0.4, cursor: "pointer",
    opacity: rest.disabled ? 0.5 : 1, ...style,
  }}>{children}</button>
);
function ConfirmBtn({ label, children, confirmLabel = "Tap again to confirm", onConfirm, style, kind = "ghost" }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 3500);
    return () => clearTimeout(t);
  }, [armed]);
  return (
    <Btn kind={kind} style={{ color: C.red, borderColor: C.red, ...(armed ? { background: C.red, color: "#FFF1EC", borderColor: C.red } : {}), ...style }}
      onClick={() => { if (armed) { setArmed(false); onConfirm(); } else setArmed(true); }}>
      {armed ? confirmLabel : (label || children)}
    </Btn>
  );
}
const Pill = ({ children, color = C.brass }) => (
  <span style={{ border: `1px solid ${color}`, color, borderRadius: 999, padding: "2px 10px", fontSize: 11, fontWeight: 700, letterSpacing: 0.6, textTransform: "uppercase", whiteSpace: "nowrap" }}>{children}</span>
);
const Stat = ({ label, value, accent }) => (
  <div style={{ flex: "1 1 40%", background: C.bark, border: `1px solid ${C.line}`, borderRadius: 10, padding: "12px 14px", minWidth: 130 }}>
    <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: C.parchDim, fontWeight: 700 }}>{label}</div>
    <div style={{ fontFamily: font.display, fontSize: 22, color: accent || C.parch, marginTop: 4 }}>{value}</div>
  </div>
);
const Toggle = ({ value, onChange, options }) => (
  <div style={{ display: "flex", gap: 8 }}>
    {options.map((w) => (
      <button key={w} onClick={() => onChange(w)} style={{
        flex: 1, padding: "10px 0", borderRadius: 8, fontWeight: 800, fontSize: 14, fontFamily: font.body, cursor: "pointer",
        background: value === w ? C.ember : C.char, color: value === w ? "#201406" : C.parchDim,
        border: `1px solid ${value === w ? C.ember : C.line}`,
      }}>{w}</button>
    ))}
  </div>
);
// Picks work-done items via a dropdown (standard job types + admin-defined specialty items),
// showing what's chosen as removable chips underneath.
function WorkPicker({ value, onChange, specialty = [] }) {
  const chosen = value || [];
  const [pick, setPick] = useState("");
  const availableStandard = WORK_OPTIONS.filter((w) => !chosen.includes(w));
  const availableSpecialty = specialty.filter((s) => !chosen.includes(s.name));
  const add = (w) => { if (w && !chosen.includes(w)) onChange([...chosen, w]); };
  const remove = (w) => onChange(chosen.filter((x) => x !== w));
  return (
    <div>
      <div style={{ display: "flex", gap: 8 }}>
        <select value={pick} onChange={(e) => setPick(e.target.value)} style={{
          flex: 1, background: C.char, color: C.parch, border: `1px solid ${C.line}`, borderRadius: 8,
          padding: "9px 10px", fontSize: 15, fontFamily: font.body,
        }}>
          <option value="">Pick a job…</option>
          {availableStandard.length > 0 && (
            <optgroup label="Standard">
              {availableStandard.map((w) => <option key={w} value={w}>{w}</option>)}
            </optgroup>
          )}
          {availableSpecialty.length > 0 && (
            <optgroup label="Specialty">
              {availableSpecialty.map((s) => <option key={s.id} value={s.name}>{s.name} — {money(Number(s.price) || 0)}</option>)}
            </optgroup>
          )}
        </select>
        <Btn kind="dark" style={{ padding: "9px 12px", fontSize: 13 }} disabled={!pick} onClick={() => { add(pick); setPick(""); }}>Add</Btn>
      </div>
      {chosen.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
          {chosen.map((w) => (
            <span key={w} style={{
              display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 12px", borderRadius: 999,
              fontWeight: 700, fontSize: 13.5, fontFamily: font.body, background: C.ember, color: "#201406", border: `1px solid ${C.ember}`,
            }}>
              {w}
              <button onClick={() => remove(w)} style={{ background: "none", border: "none", color: "#201406", cursor: "pointer", fontWeight: 900, fontSize: 15, lineHeight: 1, padding: 0 }}>×</button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
function Section({ title, open, onToggle, children, badge }) {
  return (
    <div style={{ border: `1px solid ${C.line}`, borderRadius: 10, overflow: "hidden" }}>
      <button onClick={onToggle} style={{
        width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
        background: C.bark2, border: "none", padding: "12px 14px", cursor: "pointer",
        color: C.parch, fontFamily: font.body, fontWeight: 800, fontSize: 14, letterSpacing: 0.4,
      }}>
        <span>{title}{badge ? <span style={{ color: C.ember, marginLeft: 8, fontWeight: 700, fontSize: 12 }}>{badge}</span> : null}</span>
        <span style={{ color: C.ember, fontSize: 16 }}>{open ? "−" : "+"}</span>
      </button>
      {open && <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 12, background: C.bark }}>{children}</div>}
    </div>
  );
}
const Row2 = ({ children }) => <div style={{ display: "flex", gap: 10 }}>{children.map((c, i) => <div key={i} style={{ flex: 1 }}>{c}</div>)}</div>;

// Editor for custom-job / inventory extra lines on a visit.
// value = array of { id, kind: 'job'|'inventory'|'custom', desc, amount, qty, invId? }
function ExtrasEditor({ value, onChange, savedJobs = [], inventory = [] }) {
  const items = value || [];
  const add = (line) => onChange([...items, { id: "x" + Date.now().toString(36) + Math.floor(Math.random() * 999), qty: 1, ...line }]);
  const setLine = (id, patch) => onChange(items.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  const remove = (id) => onChange(items.filter((it) => it.id !== id));
  const [pickJob, setPickJob] = useState("");
  const [pickInv, setPickInv] = useState("");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {items.length > 0 && items.map((it) => (
        <div key={it.id} style={{ background: C.char, border: `1px solid ${C.line}`, borderRadius: 8, padding: 10, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            {it.kind === "custom" ? (
              <div style={{ flex: 1 }}>
                <Input placeholder="Describe (e.g. 'Mowed the lot')" value={it.desc} onChange={(e) => setLine(it.id, { desc: e.target.value })} />
              </div>
            ) : (
              <span style={{ flex: 1, color: C.parch, fontSize: 14, fontWeight: 700, paddingTop: 8 }}>
                {it.desc || "Item"}
                {it.kind === "inventory" ? <span style={{ color: C.brass, fontWeight: 400 }}> (from stock)</span> : null}
              </span>
            )}
            <button onClick={() => remove(it.id)} style={{ background: "none", border: "none", color: C.red, cursor: "pointer", fontSize: 20, fontWeight: 800, paddingTop: 6 }}>×</button>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ flex: 1 }}>
              <Label>Qty</Label>
              <Input inputMode="decimal" value={it.qty} onChange={(e) => setLine(it.id, { qty: e.target.value })} />
            </div>
            <div style={{ flex: 1 }}>
              <Label>Price each</Label>
              <Input inputMode="decimal" value={it.amount} onChange={(e) => setLine(it.id, { amount: e.target.value })} />
            </div>
            <div style={{ flex: 1 }}>
              <Label>Line total</Label>
              <div style={{ padding: "10px 0", color: C.ember, fontWeight: 800 }}>{money((Number(it.amount) || 0) * (Number(it.qty) || 1))}</div>
            </div>
          </div>
        </div>
      ))}

      {savedJobs.length > 0 && (
        <div style={{ display: "flex", gap: 8 }}>
          <select value={pickJob} onChange={(e) => setPickJob(e.target.value)} style={{ flex: 1, background: C.char, color: C.parch, border: `1px solid ${C.line}`, borderRadius: 8, padding: "9px 10px", fontSize: 15, fontFamily: font.body }}>
            <option value="">Pick a saved job…</option>
            {savedJobs.map((j) => <option key={j.id} value={j.id}>{j.name} — {money(Number(j.price) || 0)}</option>)}
          </select>
          <Btn kind="dark" style={{ padding: "9px 12px", fontSize: 13 }} disabled={!pickJob} onClick={() => { const j = savedJobs.find((x) => String(x.id) === pickJob); if (j) add({ kind: "job", desc: j.name, amount: String(Number(j.price) || 0) }); setPickJob(""); }}>Add</Btn>
        </div>
      )}

      {inventory.length > 0 && (
        <div style={{ display: "flex", gap: 8 }}>
          <select value={pickInv} onChange={(e) => setPickInv(e.target.value)} style={{ flex: 1, background: C.char, color: C.parch, border: `1px solid ${C.line}`, borderRadius: 8, padding: "9px 10px", fontSize: 15, fontFamily: font.body }}>
            <option value="">Pull an inventory item…</option>
            {inventory.map((it) => <option key={it.id} value={it.id}>{it.name} — {it.qty} on hand, {money(Number(it.price) || 0)}</option>)}
          </select>
          <Btn kind="dark" style={{ padding: "9px 12px", fontSize: 13 }} disabled={!pickInv} onClick={() => { const inv = inventory.find((x) => String(x.id) === pickInv); if (inv) add({ kind: "inventory", desc: inv.name, amount: String(Number(inv.price) || 0), invId: inv.id }); setPickInv(""); }}>Add</Btn>
        </div>
      )}

      <Btn kind="ghost" style={{ padding: "9px 12px", fontSize: 13 }} onClick={() => add({ kind: "custom", desc: "", amount: "" })}>+ Add a one-off line</Btn>
    </div>
  );
}

// ---------- site form (created once per work site) ----------
const EMPTY_SITE = {
  customer: "", address: "", tankSize: "",
  tankType: "", fuelType: "", tankOwner: "", serial: "", tankPct: "", mfr: "", mfrDate: "",
  tagPump: "", tagTank: "", tagReel: "", tagDate: "",
  cpepEveryMonths: "", cpepNextDate: "",
};

// ---- multi-tank shapes (new sites only; old sites keep the shape above) ----
const EMPTY_TANK = {
  label: "", tankSize: "", tankType: "", fuelType: "", tankOwner: "",
  serial: "", tankPct: "", mfr: "", mfrDate: "",
  tagPump: "", tagTank: "", tagReel: "", tagDate: "",
};
const EMPTY_MT_SITE = {
  multiTank: true, customer: "", address: "",
  tanks: [], cpepEveryMonths: "", cpepNextDate: "",
};

let __tankKey = 1;
const newTankId = () => "t" + Date.now().toString(36) + (__tankKey++);

// One tank's fields inside the multi-tank site form
function TankEditor({ tank, index, onChange, onRemove }) {
  const [open, setOpen] = useState(index === 0);
  const set = (k, v) => onChange({ ...tank, [k]: v });
  return (
    <div style={{ border: `1px solid ${C.line}`, borderRadius: 10, overflow: "hidden" }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
        background: C.bark2, border: "none", padding: "12px 14px", cursor: "pointer",
        color: C.parch, fontFamily: font.body, fontWeight: 800, fontSize: 14,
      }}>
        <span>{tank.label ? tank.label : "Tank " + (index + 1)}{tank.tankSize ? " · " + tank.tankSize + " gal" : ""}</span>
        <span style={{ color: C.ember, fontSize: 16 }}>{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 12, background: C.bark }}>
          <Row2>{[
            <><Label>Tank label / name</Label><Input placeholder="North tank" value={tank.label} onChange={(e) => set("label", e.target.value)} /></>,
            <><Label>Size (gal)</Label><Input inputMode="numeric" placeholder="500" value={tank.tankSize} onChange={(e) => set("tankSize", e.target.value)} /></>,
          ]}</Row2>
          <Row2>{[
            <><Label>Type</Label><Select value={tank.tankType} onChange={(e) => set("tankType", e.target.value)} options={["", "Propane", "Fuel", "Other"]} /></>,
            <><Label>Fuel</Label><Input value={tank.fuelType} onChange={(e) => set("fuelType", e.target.value)} /></>,
          ]}</Row2>
          <Row2>{[
            <><Label>Serial #</Label><Input value={tank.serial} onChange={(e) => set("serial", e.target.value)} /></>,
            <><Label>Percentage</Label><Input inputMode="numeric" value={tank.tankPct} onChange={(e) => set("tankPct", e.target.value)} /></>,
          ]}</Row2>
          <Row2>{[
            <><Label>Manufacturer</Label><Input value={tank.mfr} onChange={(e) => set("mfr", e.target.value)} /></>,
            <><Label>Mfr date</Label><Input value={tank.mfrDate} onChange={(e) => set("mfrDate", e.target.value)} /></>,
          ]}</Row2>
          <div><Label>Who owns tank</Label><Input value={tank.tankOwner} onChange={(e) => set("tankOwner", e.target.value)} /></div>
          <ConfirmBtn label="Remove this tank" confirmLabel="Tap again to remove" style={{ padding: "8px 12px", fontSize: 13 }} onConfirm={onRemove} />
        </div>
      )}
    </div>
  );
}

function MultiSiteForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(() => {
    const base = { ...EMPTY_MT_SITE, ...(initial || {}) };
    base.tanks = (initial?.tanks || []).map((t) => ({ ...EMPTY_TANK, ...t }));
    if (base.tanks.length === 0) base.tanks = [{ ...EMPTY_TANK, id: newTankId() }];
    return base;
  });
  const [openCpep, setOpenCpep] = useState(false);
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const setTank = (id, next) => setF((p) => ({ ...p, tanks: p.tanks.map((t) => (t.id === id ? next : t)) }));
  const addTank = () => setF((p) => ({ ...p, tanks: [...p.tanks, { ...EMPTY_TANK, id: newTankId() }] }));
  const removeTank = (id) => setF((p) => ({ ...p, tanks: p.tanks.length > 1 ? p.tanks.filter((t) => t.id !== id) : p.tanks }));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontFamily: font.display, fontSize: 18, color: C.ember }}>{initial ? "Edit site" : "New work site"}</div>
        <div style={{ color: C.parchDim, fontSize: 12.5 }}>This site can hold several tanks. Add each tank at this address below.</div>
        <div><Label>Customer name</Label><Input placeholder="Customer" value={f.customer} onChange={(e) => set("customer", e.target.value)} /></div>
        <div><Label>Site address</Label><Input placeholder="Where the tanks are" value={f.address} onChange={(e) => set("address", e.target.value)} /></div>
      </Card>
      <Label>Tanks at this site ({f.tanks.length})</Label>
      {f.tanks.map((t, i) => (
        <TankEditor key={t.id} tank={t} index={i} onChange={(next) => setTank(t.id, next)} onRemove={() => removeTank(t.id)} />
      ))}
      <Btn kind="ghost" onClick={addTank}>+ Add another tank</Btn>
      <Section title="CPEP re-inspection reminder" open={openCpep} onToggle={() => setOpenCpep(!openCpep)} badge={(f.cpepEveryMonths || f.cpepNextDate) ? "Set" : null}>
        <div style={{ color: C.parchDim, fontSize: 12.5 }}>Use either one. The app flags this site on Home when it's due.</div>
        <Row2>{[
          <><Label>Every X months</Label><Input inputMode="numeric" placeholder="12" value={f.cpepEveryMonths} onChange={(e) => set("cpepEveryMonths", e.target.value)} /></>,
          <><Label>Or a set due date</Label><Input type="date" value={f.cpepNextDate} onChange={(e) => set("cpepNextDate", e.target.value)} /></>,
        ]}</Row2>
      </Section>
      <div style={{ display: "flex", gap: 10 }}>
        <Btn style={{ flex: 1 }} disabled={!f.customer.trim()} onClick={() => onSave(f)}>{initial ? "Save site" : "Create site"}</Btn>
        <Btn kind="ghost" onClick={onCancel}>Cancel</Btn>
      </div>
    </div>
  );
}

function SiteForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(() => ({ ...EMPTY_SITE, ...(initial || {}) }));
  const [open, setOpen] = useState({ tank: false, tags: false, cpep: false });
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const flip = (k) => setOpen((p) => ({ ...p, [k]: !p[k] }));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontFamily: font.display, fontSize: 18, color: C.ember }}>{initial ? "Edit site" : "New work site"}</div>
        <div><Label>Customer name</Label><Input placeholder="Customer" value={f.customer} onChange={(e) => set("customer", e.target.value)} /></div>
        <div><Label>Tank address</Label><Input placeholder="Where the tank is" value={f.address} onChange={(e) => set("address", e.target.value)} /></div>
        <div><Label>Tank size (gal)</Label><Input inputMode="numeric" placeholder="500" value={f.tankSize} onChange={(e) => set("tankSize", e.target.value)} /></div>
      </Card>
      <Section title="Tank details" open={open.tank} onToggle={() => flip("tank")}>
        <Row2>{[
          <><Label>Type of tank</Label><Select value={f.tankType} onChange={(e) => set("tankType", e.target.value)} options={["", "Propane", "Fuel", "Other"]} /></>,
          <><Label>Type of fuel</Label><Input placeholder="Gas ETH, Diesel Clear..." value={f.fuelType} onChange={(e) => set("fuelType", e.target.value)} /></>,
        ]}</Row2>
        <Row2>{[
          <><Label>Tank serial #</Label><Input value={f.serial} onChange={(e) => set("serial", e.target.value)} /></>,
          <><Label>Tank percentage</Label><Input inputMode="numeric" placeholder="%" value={f.tankPct} onChange={(e) => set("tankPct", e.target.value)} /></>,
        ]}</Row2>
        <Row2>{[
          <><Label>Manufacturer</Label><Input value={f.mfr} onChange={(e) => set("mfr", e.target.value)} /></>,
          <><Label>Manufacture date</Label><Input placeholder="1997" value={f.mfrDate} onChange={(e) => set("mfrDate", e.target.value)} /></>,
        ]}</Row2>
        <div><Label>Who owns tank</Label><Input value={f.tankOwner} onChange={(e) => set("tankOwner", e.target.value)} /></div>
      </Section>
      <Section title="Asset tags" open={open.tags} onToggle={() => flip("tags")}>
        <Row2>{[
          <><Label>Asset tag (pump)</Label><Input value={f.tagPump} onChange={(e) => set("tagPump", e.target.value)} /></>,
          <><Label>Asset tag (tank)</Label><Input value={f.tagTank} onChange={(e) => set("tagTank", e.target.value)} /></>,
        ]}</Row2>
        <Row2>{[
          <><Label>Asset tag (reel)</Label><Input value={f.tagReel} onChange={(e) => set("tagReel", e.target.value)} /></>,
          <><Label>Date tagged</Label><Input type="date" value={f.tagDate} onChange={(e) => set("tagDate", e.target.value)} /></>,
        ]}</Row2>
      </Section>
      <Section title="CPEP re-inspection reminder" open={open.cpep} onToggle={() => flip("cpep")} badge={(f.cpepEveryMonths || f.cpepNextDate) ? "Set" : null}>
        <div style={{ color: C.parchDim, fontSize: 12.5 }}>Use either one. The app flags the tank on the Home screen when it's due.</div>
        <Row2>{[
          <><Label>Every X months</Label><Input inputMode="numeric" placeholder="12" value={f.cpepEveryMonths} onChange={(e) => set("cpepEveryMonths", e.target.value)} /></>,
          <><Label>Or a set due date</Label><Input type="date" value={f.cpepNextDate} onChange={(e) => set("cpepNextDate", e.target.value)} /></>,
        ]}</Row2>
      </Section>
      <div style={{ display: "flex", gap: 10 }}>
        <Btn style={{ flex: 1 }} onClick={() => onSave(f)}>{initial ? "Save site" : "Create site"}</Btn>
        <Btn kind="ghost" onClick={onCancel}>Cancel</Btn>
      </div>
    </div>
  );
}

// ---------- visit form (logged every trip to the site) ----------
const EMPTY_VISIT = {
  date: "", workers: "Both", workDone: [], hours: "", price: "", notes: "", whatUsed: "", paid: false, invoice: "", photos: [], miles: "",
  foundation: "", condition: "", location: "", leakCheck: "", hooked: "", hookedWhat: "",
  cpep: "No", cpepAddress: "", cpepDate: "", cpepTech: "", cpepSystem: "", cpepLineSize: "", cpepRegulator: "", cpepNotes: "",
  extras: [], materials: "",
};

function VisitForm({ site, initial, onSave, onCancel, prices, savedJobs = [], inventory = [], specialty = [] }) {
  const [v, setV] = useState(() => ({ ...EMPTY_VISIT, date: todayLocal(), ...(initial || {}) }));
  const [open, setOpen] = useState({ cond: false, cpep: initial?.cpep === "Yes", extras: (initial?.extras || []).length > 0 });
  const [auto, setAuto] = useState(!initial);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoErr, setPhotoErr] = useState("");
  const set = (k, val) => setV((p) => ({ ...p, [k]: val }));
  const addPhotos = async (files) => {
    if (!files || !files.length) return;
    setPhotoErr(""); setPhotoBusy(true);
    try {
      const cur = v.photos || [];
      const room = Math.max(0, 8 - cur.length);
      const pick = Array.from(files).slice(0, room);
      const encoded = [];
      for (const f of pick) { try { encoded.push(await fileToSmallJpeg(f)); } catch { /* skip bad file */ } }
      setV((p) => ({ ...p, photos: [...(p.photos || []), ...encoded] }));
      if (files.length > room) setPhotoErr("Up to 8 photos per visit — added the first " + room + ".");
    } catch { setPhotoErr("Couldn't add those photos."); }
    finally { setPhotoBusy(false); }
  };
  const removePhoto = (idx) => setV((p) => ({ ...p, photos: (p.photos || []).filter((_, i) => i !== idx) }));
  const flip = (k) => setOpen((p) => ({ ...p, [k]: !p[k] }));
  const size = Number(site.tankSize) || 0;
  const sug = suggestPrice(v, size, prices, specialty);
  const extrasBill = billableExtras(v);
  const autoTotal = sug.total + extrasBill;
  const needsHours = (v.workDone || []).includes("Heavy Prep") || (((v.workDone || []).includes("Paint Kem Bond") || (v.workDone || []).includes("Paint Enamel")) && size > 2500);
  useEffect(() => {
    if (auto) setV((p) => ({ ...p, price: autoTotal > 0 ? String(autoTotal) : "" }));
  }, [autoTotal, auto]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontFamily: font.display, fontSize: 18, color: C.ember }}>{initial ? "Edit visit" : "Log a visit"}</div>
        <div style={{ color: C.parchDim, fontSize: 13 }}>{site.customer}{site.address ? " · " + site.address : ""}{size ? " · " + size + " gal" : ""}</div>
        <Row2>{[
          <><Label>Date</Label><Input type="date" value={v.date} onChange={(e) => set("date", e.target.value)} /></>,
          <><Label>Worker</Label><Toggle value={v.workers} onChange={(x) => set("workers", x)} options={["Isaac", "Isaiah", "Both"]} /></>,
        ]}</Row2>
        <div>
          <Label>Work done this visit</Label>
          <WorkPicker value={v.workDone} onChange={(next) => set("workDone", next)} specialty={specialty} />
        </div>
      </Card>

      <Section title="Container & safety check" open={open.cond} onToggle={() => flip("cond")}>
        <Row2>{[
          <><Label>Foundation</Label><Select value={v.foundation} onChange={(e) => set("foundation", e.target.value)} options={CONDITIONS} /></>,
          <><Label>Condition</Label><Select value={v.condition} onChange={(e) => set("condition", e.target.value)} options={CONDITIONS} /></>,
        ]}</Row2>
        <Row2>{[
          <><Label>Location</Label><Select value={v.location} onChange={(e) => set("location", e.target.value)} options={CONDITIONS} /></>,
          <><Label>Fitting leak check</Label><Select value={v.leakCheck} onChange={(e) => set("leakCheck", e.target.value)} options={["", "Pass", "Fail", "N/A"]} /></>,
        ]}</Row2>
        <div><Label>Hooked up to something?</Label><Toggle value={v.hooked} onChange={(x) => set("hooked", x)} options={["Yes", "No"]} /></div>
        {v.hooked === "Yes" && <div><Label>If so, what</Label><Input placeholder="House, grain bin fan..." value={v.hookedWhat} onChange={(e) => set("hookedWhat", e.target.value)} /></div>}
      </Section>

      <Section title="CPEP inspection" open={open.cpep} onToggle={() => flip("cpep")} badge={v.cpep === "Yes" ? "Yes" : null}>
        <div><Label>CPEP inspection this visit?</Label><Toggle value={v.cpep} onChange={(x) => set("cpep", x)} options={["Yes", "No"]} /></div>
        {v.cpep === "Yes" && (<>
          <Row2>{[
            <><Label>Date inspected</Label><Input type="date" value={v.cpepDate} onChange={(e) => set("cpepDate", e.target.value)} /></>,
            <><Label>Tech name</Label><Input placeholder="Isaac Meeker" value={v.cpepTech} onChange={(e) => set("cpepTech", e.target.value)} /></>,
          ]}</Row2>
          <div><Label>Service address</Label><Input value={v.cpepAddress} onChange={(e) => set("cpepAddress", e.target.value)} /></div>
          <Row2>{[
            <><Label>Type of system</Label><Input placeholder="Propane, Poly..." value={v.cpepSystem} onChange={(e) => set("cpepSystem", e.target.value)} /></>,
            <><Label>Line size</Label><Input placeholder='1/2"' value={v.cpepLineSize} onChange={(e) => set("cpepLineSize", e.target.value)} /></>,
          ]}</Row2>
          <div><Label>Regulator</Label><TextArea rows={2} placeholder="Tank rego LV4403TR9 07-2017..." value={v.cpepRegulator} onChange={(e) => set("cpepRegulator", e.target.value)} /></div>
          <div><Label>Notes on system</Label><TextArea rows={2} value={v.cpepNotes} onChange={(e) => set("cpepNotes", e.target.value)} /></div>
        </>)}
      </Section>

      <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div><Label>What was used</Label><Input placeholder="Two POR-15 kits, grinder wheel..." value={v.whatUsed} onChange={(e) => set("whatUsed", e.target.value)} /></div>
        <div><Label>Notes</Label><TextArea rows={2} value={v.notes} onChange={(e) => set("notes", e.target.value)} /></div>
        <div>
          <Label>Photos ({(v.photos || []).length}/8)</Label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {(v.photos || []).map((src, i) => (
              <div key={i} style={{ position: "relative" }}>
                <img src={src} alt={"visit photo " + (i + 1)} style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 8, border: `1px solid ${C.line}` }} />
                <button onClick={() => removePhoto(i)} style={{
                  position: "absolute", top: -6, right: -6, width: 22, height: 22, borderRadius: 99,
                  background: C.red, color: "#FFF1EC", border: "none", cursor: "pointer", fontWeight: 800, fontSize: 13, lineHeight: 1,
                }}>×</button>
              </div>
            ))}
            {(v.photos || []).length < 8 && (
              <label style={{
                width: 72, height: 72, borderRadius: 8, border: `1px dashed ${C.brass}`, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", color: C.brass, fontSize: 26,
              }}>
                {photoBusy ? "…" : "+"}
                <input type="file" accept="image/*" multiple style={{ display: "none" }} onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} />
              </label>
            )}
          </div>
          {photoErr && <div style={{ color: C.red, fontSize: 12.5, marginTop: 6 }}>{photoErr}</div>}
        </div>
        {needsHours && (
          <div><Label>Hours (for hourly work)</Label><Input inputMode="decimal" placeholder="2" value={v.hours} onChange={(e) => set("hours", e.target.value)} /></div>
        )}
        {isHeavyPrep(v) && (
          <div><Label>Materials cost for heavy prep ($, optional)</Label><Input inputMode="decimal" placeholder="0.00" value={v.materials} onChange={(e) => set("materials", e.target.value)} /></div>
        )}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <Label>Custom jobs & items used</Label>
            {extrasTotal(v) > 0 && <span style={{ color: C.brass, fontSize: 12 }}>{money(extrasTotal(v))} listed</span>}
          </div>
          <ExtrasEditor value={v.extras} onChange={(next) => set("extras", next)} savedJobs={savedJobs} inventory={inventory} />
          {(v.extras || []).some((e) => e.kind === "inventory") && !isHeavyPrep(v) && (
            <div style={{ color: C.parchDim, fontSize: 12, marginTop: 6 }}>Items pulled from stock are tracked but bill $0 unless this is a heavy-prep visit (or you type a price on the line).</div>
          )}
        </div>
        <div><Label>Miles driven (round trip, optional)</Label><Input inputMode="decimal" placeholder="0" value={v.miles} onChange={(e) => set("miles", e.target.value)} /></div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <Label>Price this visit ($)</Label>
            <button onClick={() => setAuto(!auto)} style={{
              background: auto ? C.ember : C.char, color: auto ? "#201406" : C.parchDim,
              border: `1px solid ${auto ? C.ember : C.line}`, borderRadius: 999,
              padding: "4px 12px", fontSize: 12, fontWeight: 800, fontFamily: font.body, cursor: "pointer",
            }}>{auto ? "Auto price: ON" : "Manual override"}</button>
          </div>
          <Input inputMode="decimal" placeholder="0.00" value={v.price} readOnly={auto}
            onChange={(e) => set("price", e.target.value)} style={auto ? { opacity: 0.75 } : {}} />
          {autoTotal > 0 && (
            <div style={{ color: C.parchDim, fontSize: 12, marginTop: 6 }}>
              {sug.total > 0 ? "Tank work: " + money(sug.total) + " — " + sug.parts.join(" · ") : ""}
              {extrasBill > 0 ? (sug.total > 0 ? " · " : "") + "Extras: " + money(extrasBill) : ""}
              {auto ? "" : " (tap Auto to use it)"}
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Btn onClick={() => onSave({ ...v, work: (v.workDone || []).join("; ") })} style={{ flex: 1 }}>{initial ? "Save visit" : "Add visit"}</Btn>
          <Btn kind="ghost" onClick={onCancel}>Cancel</Btn>
        </div>
      </Card>
    </div>
  );
}

// Visit form for multi-tank sites: pick tanks worked, each with its own work + price.
function MultiVisitForm({ site, initial, onSave, onCancel, prices, savedJobs = [], inventory = [], specialty = [] }) {
  const tanks = site.tanks || [];
  const [v, setV] = useState(() => ({
    date: todayLocal(), workers: "Both", notes: "", whatUsed: "", paid: false, invoice: "", photos: [], miles: "",
    foundation: "", condition: "", location: "", leakCheck: "", hooked: "", hookedWhat: "",
    cpep: "No", cpepAddress: "", cpepDate: "", cpepTech: "", cpepSystem: "", cpepLineSize: "", cpepRegulator: "", cpepNotes: "",
    price: "", manualPrice: false,
    tankWorks: [], extras: [], materials: "",
    ...(initial || {}),
  }));
  const [open, setOpen] = useState({ cond: false, cpep: initial?.cpep === "Yes" });
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoErr, setPhotoErr] = useState("");
  const set = (k, val) => setV((p) => ({ ...p, [k]: val }));

  const tankWorkFor = (tankId) => (v.tankWorks || []).find((tw) => tw.tankId === tankId);
  const isTankOn = (tankId) => !!tankWorkFor(tankId);
  const toggleTank = (tankId) => setV((p) => {
    const on = (p.tankWorks || []).some((tw) => tw.tankId === tankId);
    return { ...p, tankWorks: on ? p.tankWorks.filter((tw) => tw.tankId !== tankId) : [...(p.tankWorks || []), { tankId, workDone: [], hours: "" }] };
  });
  const setTankWorkDone = (tankId, next) => setV((p) => ({
    ...p, tankWorks: p.tankWorks.map((tw) => tw.tankId === tankId ? { ...tw, workDone: next } : tw),
  }));
  const setTankHours = (tankId, hrs) => setV((p) => ({ ...p, tankWorks: p.tankWorks.map((tw) => tw.tankId === tankId ? { ...tw, hours: hrs } : tw) }));

  const addPhotos = async (files) => {
    if (!files || !files.length) return;
    setPhotoErr(""); setPhotoBusy(true);
    try {
      const room = Math.max(0, 8 - (v.photos || []).length);
      const pick = Array.from(files).slice(0, room);
      const encoded = [];
      for (const f of pick) { try { encoded.push(await fileToSmallJpeg(f)); } catch { /* skip */ } }
      setV((p) => ({ ...p, photos: [...(p.photos || []), ...encoded] }));
      if (files.length > room) setPhotoErr("Up to 8 photos per visit — added the first " + room + ".");
    } catch { setPhotoErr("Couldn't add those photos."); }
    finally { setPhotoBusy(false); }
  };
  const removePhoto = (idx) => setV((p) => ({ ...p, photos: (p.photos || []).filter((_, i) => i !== idx) }));

  const sug = suggestMultiPrice(v.tankWorks, tanks, prices, specialty);
  const extrasBill = billableExtras(v);
  const autoTotal = sug.total + extrasBill;
  useEffect(() => {
    if (!v.manualPrice) setV((p) => ({ ...p, price: autoTotal > 0 ? String(autoTotal) : "" }));
  }, [autoTotal, v.manualPrice]);

  const tankNeedsHours = (tw, tank) => (tw.workDone || []).includes("Heavy Prep") || (((tw.workDone || []).includes("Paint Kem Bond") || (tw.workDone || []).includes("Paint Enamel")) && (Number(tank.tankSize) || 0) > 2500);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontFamily: font.display, fontSize: 18, color: C.ember }}>{initial ? "Edit visit" : "Log a visit"}</div>
        <div style={{ color: C.parchDim, fontSize: 13 }}>{site.customer}{site.address ? " · " + site.address : ""}</div>
        <Row2>{[
          <><Label>Date</Label><Input type="date" value={v.date} onChange={(e) => set("date", e.target.value)} /></>,
          <><Label>Worker</Label><Toggle value={v.workers} onChange={(x) => set("workers", x)} options={["Isaac", "Isaiah", "Both"]} /></>,
        ]}</Row2>
      </Card>

      <Label>Which tanks did you work? Tap to include, then check the work for each.</Label>
      {tanks.length === 0 && <Card style={{ textAlign: "center", color: C.parchDim }}>This site has no tanks yet. Add tanks to the site first.</Card>}
      {tanks.map((tank, i) => {
        const on = isTankOn(tank.id);
        const tw = tankWorkFor(tank.id);
        return (
          <div key={tank.id} style={{ border: `1px solid ${on ? C.ember : C.line}`, borderRadius: 10, overflow: "hidden" }}>
            <button onClick={() => toggleTank(tank.id)} style={{
              width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
              background: on ? C.bark2 : C.char, border: "none", padding: "12px 14px", cursor: "pointer",
              color: C.parch, fontFamily: font.body, fontWeight: 800, fontSize: 14,
            }}>
              <span>{on ? "✓ " : ""}{tank.label || "Tank " + (i + 1)}{tank.tankSize ? " · " + tank.tankSize + " gal" : ""}</span>
              <span style={{ color: C.ember, fontSize: 13 }}>{on ? "Included" : "Tap to add"}</span>
            </button>
            {on && tw && (
              <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10, background: C.bark }}>
                <WorkPicker value={tw.workDone} onChange={(next) => setTankWorkDone(tank.id, next)} specialty={specialty} />
                {tankNeedsHours(tw, tank) && (
                  <div><Label>Hours (hourly work on this tank)</Label><Input inputMode="decimal" placeholder="2" value={tw.hours} onChange={(e) => setTankHours(tank.id, e.target.value)} /></div>
                )}
              </div>
            )}
          </div>
        );
      })}

      <Section title="Container & safety check" open={open.cond} onToggle={() => setOpen((p) => ({ ...p, cond: !p.cond }))}>
        <Row2>{[
          <><Label>Foundation</Label><Select value={v.foundation} onChange={(e) => set("foundation", e.target.value)} options={CONDITIONS} /></>,
          <><Label>Condition</Label><Select value={v.condition} onChange={(e) => set("condition", e.target.value)} options={CONDITIONS} /></>,
        ]}</Row2>
        <Row2>{[
          <><Label>Location</Label><Select value={v.location} onChange={(e) => set("location", e.target.value)} options={CONDITIONS} /></>,
          <><Label>Fitting leak check</Label><Select value={v.leakCheck} onChange={(e) => set("leakCheck", e.target.value)} options={["", "Pass", "Fail", "N/A"]} /></>,
        ]}</Row2>
        <div><Label>Hooked up to something?</Label><Toggle value={v.hooked} onChange={(x) => set("hooked", x)} options={["Yes", "No"]} /></div>
        {v.hooked === "Yes" && <div><Label>If so, what</Label><Input value={v.hookedWhat} onChange={(e) => set("hookedWhat", e.target.value)} /></div>}
      </Section>

      <Section title="CPEP inspection" open={open.cpep} onToggle={() => setOpen((p) => ({ ...p, cpep: !p.cpep }))} badge={v.cpep === "Yes" ? "Yes" : null}>
        <div><Label>CPEP inspection this visit?</Label><Toggle value={v.cpep} onChange={(x) => set("cpep", x)} options={["Yes", "No"]} /></div>
        {v.cpep === "Yes" && (<>
          <Row2>{[
            <><Label>Date inspected</Label><Input type="date" value={v.cpepDate} onChange={(e) => set("cpepDate", e.target.value)} /></>,
            <><Label>Tech name</Label><Input value={v.cpepTech} onChange={(e) => set("cpepTech", e.target.value)} /></>,
          ]}</Row2>
          <div><Label>Service address</Label><Input value={v.cpepAddress} onChange={(e) => set("cpepAddress", e.target.value)} /></div>
          <Row2>{[
            <><Label>Type of system</Label><Input value={v.cpepSystem} onChange={(e) => set("cpepSystem", e.target.value)} /></>,
            <><Label>Line size</Label><Input value={v.cpepLineSize} onChange={(e) => set("cpepLineSize", e.target.value)} /></>,
          ]}</Row2>
          <div><Label>Regulator</Label><TextArea rows={2} value={v.cpepRegulator} onChange={(e) => set("cpepRegulator", e.target.value)} /></div>
          <div><Label>Notes on system</Label><TextArea rows={2} value={v.cpepNotes} onChange={(e) => set("cpepNotes", e.target.value)} /></div>
        </>)}
      </Section>

      <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div><Label>What was used</Label><Input value={v.whatUsed} onChange={(e) => set("whatUsed", e.target.value)} /></div>
        <div><Label>Notes</Label><TextArea rows={2} value={v.notes} onChange={(e) => set("notes", e.target.value)} /></div>
        <div>
          <Label>Photos ({(v.photos || []).length}/8)</Label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {(v.photos || []).map((src, i) => (
              <div key={i} style={{ position: "relative" }}>
                <img src={src} alt={"photo " + (i + 1)} style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 8, border: `1px solid ${C.line}` }} />
                <button onClick={() => removePhoto(i)} style={{ position: "absolute", top: -6, right: -6, width: 22, height: 22, borderRadius: 99, background: C.red, color: "#FFF1EC", border: "none", cursor: "pointer", fontWeight: 800, fontSize: 13, lineHeight: 1 }}>×</button>
              </div>
            ))}
            {(v.photos || []).length < 8 && (
              <label style={{ width: 72, height: 72, borderRadius: 8, border: `1px dashed ${C.brass}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: C.brass, fontSize: 26 }}>
                {photoBusy ? "…" : "+"}
                <input type="file" accept="image/*" multiple style={{ display: "none" }} onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} />
              </label>
            )}
          </div>
          {photoErr && <div style={{ color: C.red, fontSize: 12.5, marginTop: 6 }}>{photoErr}</div>}
        </div>
        <div><Label>Miles driven (round trip, optional)</Label><Input inputMode="decimal" value={v.miles} onChange={(e) => set("miles", e.target.value)} /></div>
        {isHeavyPrep(v) && (
          <div><Label>Materials cost for heavy prep ($, optional)</Label><Input inputMode="decimal" placeholder="0.00" value={v.materials} onChange={(e) => set("materials", e.target.value)} /></div>
        )}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <Label>Custom jobs & items used</Label>
            {extrasTotal(v) > 0 && <span style={{ color: C.brass, fontSize: 12 }}>{money(extrasTotal(v))} listed</span>}
          </div>
          <ExtrasEditor value={v.extras} onChange={(next) => set("extras", next)} savedJobs={savedJobs} inventory={inventory} />
          {(v.extras || []).some((e) => e.kind === "inventory") && !isHeavyPrep(v) && (
            <div style={{ color: C.parchDim, fontSize: 12, marginTop: 6 }}>Items pulled from stock are tracked but bill $0 unless this is a heavy-prep visit (or you type a price on the line).</div>
          )}
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <Label>Visit total ($)</Label>
            <button onClick={() => set("manualPrice", !v.manualPrice)} style={{
              background: !v.manualPrice ? C.ember : C.char, color: !v.manualPrice ? "#201406" : C.parchDim,
              border: `1px solid ${!v.manualPrice ? C.ember : C.line}`, borderRadius: 999,
              padding: "4px 12px", fontSize: 12, fontWeight: 800, fontFamily: font.body, cursor: "pointer",
            }}>{!v.manualPrice ? "Auto price: ON" : "Manual override"}</button>
          </div>
          <Input inputMode="decimal" placeholder="0.00" value={v.price} readOnly={!v.manualPrice} onChange={(e) => set("price", e.target.value)} style={!v.manualPrice ? { opacity: 0.75 } : {}} />
          {(sug.lines.length > 0 || extrasBill > 0) && (
            <div style={{ color: C.parchDim, fontSize: 12, marginTop: 8, display: "flex", flexDirection: "column", gap: 3 }}>
              {sug.lines.map((ln) => (
                <div key={ln.tankId}>{ln.label}: {money(ln.subtotal)} <span style={{ color: C.brass }}>({ln.parts.join(" · ")})</span></div>
              ))}
              {extrasBill > 0 && <div>Custom jobs & billed materials: {money(extrasBill)}</div>}
              <div style={{ color: C.parch, fontWeight: 700, marginTop: 2 }}>Total: {money(autoTotal)}</div>
            </div>
          )}
        </div>
        <label style={{ display: "flex", alignItems: "center", gap: 10, color: C.parch, fontSize: 15 }}>
          <input type="checkbox" checked={v.paid} onChange={(e) => set("paid", e.target.checked)} style={{ width: 20, height: 20, accentColor: C.ember }} />
          Customer has paid
        </label>
        <div style={{ display: "flex", gap: 10 }}>
          <Btn style={{ flex: 1 }} disabled={(v.tankWorks || []).length === 0} onClick={() => {
            const workSummary = (v.tankWorks || []).map((tw) => {
              const t = tanks.find((x) => x.id === tw.tankId);
              return (t?.label || "Tank") + ": " + (tw.workDone || []).join(", ");
            }).join(" | ");
            onSave({ ...v, work: workSummary });
          }}>{initial ? "Save visit" : "Add visit"}</Btn>
          <Btn kind="ghost" onClick={onCancel}>Cancel</Btn>
        </div>
      </Card>
    </div>
  );
}

// ---------- printable docs ----------
const RLine = ({ k, v }) => (v ? (
  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "6px 0", borderBottom: "1px solid #DCD0B6", fontSize: 13.5 }}>
    <span style={{ color: "#6B5B3E", fontWeight: 700 }}>{k}</span>
    <span style={{ textAlign: "right", fontWeight: 600 }}>{v}</span>
  </div>
) : null);
const RHead = ({ children }) => (
  <div style={{ fontFamily: font.display, fontSize: 13, color: C.emberDeep, textTransform: "uppercase", letterSpacing: 1, margin: "14px 0 4px" }}>{children}</div>
);
const DocFoot = () => (
  <div style={{ marginTop: 16, paddingTop: 10, borderTop: "2px solid #2A2013", fontSize: 11, color: "#6B5B3E", textAlign: "center", letterSpacing: 1.5, fontWeight: 700 }}>
    FAITH · FAMILY · FREEDOM
  </div>
);
const DocHead = ({ right }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
    <div>
      <div style={{ fontFamily: font.display, fontSize: 19 }}>MEEKERS MAYHEM</div>
      <div style={{ fontSize: 12.5, marginTop: 4 }}>MeekersMayhem@outlook.com<br />309-241-5285</div>
    </div>
    <div style={{ textAlign: "right" }}>{right}</div>
  </div>
);

function SiteReportView({ r }) {
  const s = r.site;
  const visits = r.visits || [];
  return (
    <div style={{ background: C.parch, color: "#2A2013", borderRadius: 12, padding: 18 }}>
      <DocHead right={<>
        <div style={{ fontFamily: font.display, fontSize: 15, color: C.emberDeep }}>TANK SERVICE &<br />INSPECTION REPORT</div>
        <div style={{ fontSize: 12, marginTop: 4 }}>{r.createdAt}</div>
      </>} />
      <RHead>Customer & site</RHead>
      <RLine k="Customer" v={s.customer} />
      <RLine k="Tank address" v={s.address} />
      {s.multiTank ? (
        (s.tanks || []).map((t, i) => (
          <div key={t.id || i}>
            <RHead>{t.label || "Tank " + (i + 1)}</RHead>
            <RLine k="Type" v={t.tankType} />
            <RLine k="Fuel" v={t.fuelType} />
            <RLine k="Size" v={t.tankSize ? t.tankSize + " gal" : ""} />
            <RLine k="Serial #" v={t.serial} />
            <RLine k="Percentage" v={t.tankPct ? t.tankPct + "%" : ""} />
            <RLine k="Manufacturer" v={t.mfr} />
            <RLine k="Manufacture date" v={t.mfrDate} />
            <RLine k="Owner" v={t.tankOwner} />
            {(t.tagPump || t.tagTank || t.tagReel) ? <RLine k="Asset tags" v={[t.tagPump && "pump " + t.tagPump, t.tagTank && "tank " + t.tagTank, t.tagReel && "reel " + t.tagReel].filter(Boolean).join(", ")} /> : null}
          </div>
        ))
      ) : (<>
        <RHead>Tank</RHead>
        <RLine k="Type" v={s.tankType} />
        <RLine k="Fuel" v={s.fuelType} />
        <RLine k="Size" v={s.tankSize ? s.tankSize + " gal" : ""} />
        <RLine k="Serial #" v={s.serial} />
        <RLine k="Percentage" v={s.tankPct ? s.tankPct + "%" : ""} />
        <RLine k="Manufacturer" v={s.mfr} />
        <RLine k="Manufacture date" v={s.mfrDate} />
        <RLine k="Owner" v={s.tankOwner} />
        {(s.tagPump || s.tagTank || s.tagReel) && (<>
          <RHead>Asset tags</RHead>
          <RLine k="Pump" v={s.tagPump} />
          <RLine k="Tank" v={s.tagTank} />
          <RLine k="Reel" v={s.tagReel} />
          <RLine k="Date tagged" v={s.tagDate} />
        </>)}
      </>)}
      {visits.map((v, i) => (
        <div key={i}>
          <RHead>Visit {i + 1} — {v.date || "no date"}</RHead>
          <RLine k="Work performed" v={workText(v)} />
          <RLine k="Worker(s)" v={v.workers === "Both" ? "Isaac & Isaiah Meeker" : (v.workers ? v.workers + " Meeker" : "")} />
          <RLine k="Foundation" v={v.foundation} />
          <RLine k="Condition" v={v.condition} />
          <RLine k="Location" v={v.location} />
          <RLine k="Fitting leak check" v={v.leakCheck} />
          <RLine k="Hooked up to" v={v.hooked === "Yes" ? (v.hookedWhat || "Yes") : v.hooked} />
          {v.cpep === "Yes" && (<>
            <RLine k="CPEP — date inspected" v={v.cpepDate} />
            <RLine k="CPEP — tech" v={v.cpepTech} />
            <RLine k="CPEP — service address" v={v.cpepAddress} />
            <RLine k="CPEP — system" v={v.cpepSystem} />
            <RLine k="CPEP — line size" v={v.cpepLineSize} />
            <RLine k="CPEP — regulator" v={v.cpepRegulator} />
            <RLine k="CPEP — notes" v={v.cpepNotes} />
          </>)}
          <RLine k="Materials used" v={v.whatUsed} />
          <RLine k="Notes" v={v.notes} />
          {(v.photos || []).length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "8px 0" }}>
              {v.photos.map((src, pi) => (
                <img key={pi} src={src} alt={"visit " + (i + 1) + " photo"} style={{ width: 90, height: 90, objectFit: "cover", borderRadius: 6, border: "1px solid #C9BBA0" }} />
              ))}
            </div>
          )}
        </div>
      ))}
      <DocFoot />
    </div>
  );
}

function SummaryReportView({ r }) {
  const d = r.data;
  return (
    <div style={{ background: C.parch, color: "#2A2013", borderRadius: 12, padding: 18 }}>
      <DocHead right={<>
        <div style={{ fontFamily: font.display, fontSize: 15, color: C.emberDeep }}>BUSINESS SUMMARY</div>
        <div style={{ fontSize: 12, marginTop: 4 }}>{r.createdAt}</div>
      </>} />
      <RHead>Period</RHead>
      <RLine k="Scope" v={d.scope} />
      <RLine k="Visits" v={String(d.count)} />
      <RHead>Money</RHead>
      <RLine k="Revenue" v={money(d.rev)} />
      <RLine k="Collected" v={money(d.paid)} />
      <RLine k="Still owed" v={money(d.rev - d.paid)} />
      <RHead>Payroll split</RHead>
      <RLine k="Isaac" v={money(d.isaac)} />
      <RLine k="Isaiah" v={money(d.isaiah)} />
      <RLine k="Management (10%)" v={money(d.mgmt)} />
      <RLine k="Business keeps" v={money(d.biz)} />
      <DocFoot />
    </div>
  );
}

function InvoiceDoc({ inv }) {
  return (
    <div style={{ background: C.parch, color: "#2A2013", borderRadius: 12, padding: 18 }}>
      <DocHead right={<>
        <div style={{ fontFamily: font.display, fontSize: 16, color: C.emberDeep }}>INVOICE</div>
        <div style={{ fontWeight: 800 }}>#{inv.number}</div>
        <div style={{ fontSize: 12 }}>{new Date().toLocaleDateString()}</div>
      </>} />
      <div style={{ marginTop: 14, fontSize: 13 }}>
        <span style={{ fontWeight: 800, textTransform: "uppercase", fontSize: 11, letterSpacing: 1 }}>Bill to</span>
        <div style={{ fontWeight: 800, fontSize: 15 }}>{inv.customer}</div>
        {inv.address ? <div style={{ fontSize: 13 }}>{inv.address}</div> : null}
      </div>
      <div style={{ marginTop: 14, borderTop: "2px solid #2A2013" }}>
        {inv.lines.map((l, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "9px 0", borderBottom: "1px solid #C9BBA0", fontSize: 13.5 }}>
            <div>
              <div style={{ fontWeight: 600 }}>{l.desc}</div>
              <div style={{ fontSize: 12, color: "#6B5B3E" }}>{l.sub}</div>
            </div>
            <div style={{ fontWeight: 800, whiteSpace: "nowrap" }}>{l.amount != null ? money(l.amount) : "—"}</div>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0 2px", fontFamily: font.display, fontSize: 17 }}>
          <span>Total</span><span style={{ color: C.emberDeep }}>{money(inv.total)}</span>
        </div>
      </div>
      <DocFoot />
    </div>
  );
}

// ---------- migration from the old flat-jobs shape ----------
function migrate(parsed) {
  const base = { sites: [], nextSiteId: 1, nextVisitId: 1, settings: DEFAULT_SETTINGS, reports: [], nextReportId: 1, schedule: [], nextScheduleId: 1, inventory: [], nextInvId: 1, savedJobs: [], nextSavedJobId: 1, specialtyWork: [], nextSpecialtyId: 1, oddInvoices: [], nextOddId: 1, ...(parsed || {}) };
  base.settings = { ...DEFAULT_SETTINGS, ...base.settings, prices: { ...DEFAULT_PRICES, ...(base.settings?.prices || {}) } };
  if (!parsed?.sites && Array.isArray(parsed?.jobs) && parsed.jobs.length) {
    let sid = 1, vid = 1;
    base.sites = parsed.jobs.map((j) => ({
      id: sid++,
      customer: j.customer || "", address: j.address || "", tankSize: j.tankSize || "",
      tankType: j.tankType || "", fuelType: j.fuelType || "", tankOwner: j.tankOwner || "",
      serial: j.serial || "", tankPct: j.tankPct || "", mfr: j.mfr || "", mfrDate: j.mfrDate || "",
      tagPump: j.tagPump || "", tagTank: j.tagTank || "", tagReel: j.tagReel || "", tagDate: j.tagDate || "",
      visits: [{
        id: vid++, date: j.date || "", workers: j.workers || "Both",
        workDone: j.workDone || (j.work ? j.work.split(";").map((x) => x.trim()).filter(Boolean) : []),
        hours: j.hours || "", price: j.price || "", notes: j.notes || "", whatUsed: j.whatUsed || "",
        paid: !!j.paid, invoice: j.invoice || "",
        foundation: j.foundation || "", condition: j.condition || "", location: j.location || "",
        leakCheck: j.leakCheck || "", hooked: j.hooked || "", hookedWhat: j.hookedWhat || "",
        cpep: j.cpep || "No", cpepAddress: j.cpepAddress || "", cpepDate: j.cpepDate || "", cpepTech: j.cpepTech || "",
        cpepSystem: j.cpepSystem || "", cpepLineSize: j.cpepLineSize || "", cpepRegulator: j.cpepRegulator || "", cpepNotes: j.cpepNotes || "",
      }],
    }));
    base.nextSiteId = sid; base.nextVisitId = vid;
  }
  if (!Array.isArray(base.sites)) base.sites = [];
  for (const k of ["inventory", "savedJobs", "specialtyWork", "oddInvoices"]) if (!Array.isArray(base[k])) base[k] = [];
  for (const k of ["nextInvId", "nextSavedJobId", "nextSpecialtyId", "nextOddId"]) if (!base[k]) base[k] = 1;
  if (!base.invoiceLines || typeof base.invoiceLines !== "object" || Array.isArray(base.invoiceLines)) base.invoiceLines = {};
  if (!Array.isArray(base.schedule)) base.schedule = [];
  if (!base.nextScheduleId) base.nextScheduleId = 1;
  return base;
}

// ---------- main app ----------
function MainApp({ user, onLogout, authState, authApi }) {
  const [tab, setTab] = useState("home");
  const [data, setData] = useState(null);
  const [saveErr, setSaveErr] = useState(false);
  const [addingSite, setAddingSite] = useState(false);
  const [openSite, setOpenSite] = useState(null);      // site id
  const [editingSite, setEditingSite] = useState(false);
  const [addingVisit, setAddingVisit] = useState(false);
  const [editingVisit, setEditingVisit] = useState(null); // visit id
  const [openInvoice, setOpenInvoice] = useState(null);
  const [openReport, setOpenReport] = useState(null);
  const [makingInvoice, setMakingInvoice] = useState(false);
  const [selVisits, setSelVisits] = useState([]);
  const [invNum, setInvNum] = useState("");
  const [newReport, setNewReport] = useState(null);
  const [pickSite, setPickSite] = useState("");
  const [from, setFrom] = useState(""); const [to, setTo] = useState("");
  const [sumFrom, setSumFrom] = useState(""); const [sumTo, setSumTo] = useState("");
  const [printing, setPrinting] = useState(false);
  const [printName, setPrintName] = useState("MeekersMayhem");
  const [printErr, setPrintErr] = useState("");
  const [pwCur, setPwCur] = useState(""); const [pwNew, setPwNew] = useState("");
  const [pwMsg, setPwMsg] = useState(""); const [showPw, setShowPw] = useState(false);
  const [nuName, setNuName] = useState(""); const [nuPass, setNuPass] = useState("");
  const [nuRole, setNuRole] = useState("user"); const [nuApproved, setNuApproved] = useState(false);
  const [nuPerms, setNuPerms] = useState({ sites: true, calendar: true, invoices: false, reports: false, payroll: false, inventory: false });
  const [invAdding, setInvAdding] = useState(false);
  const [invForm, setInvForm] = useState({ name: "", qty: "", price: "", lowAt: "", category: "" });
  const [invEditId, setInvEditId] = useState(null);
  const [jobAdding, setJobAdding] = useState(false);
  const [jobForm, setJobForm] = useState({ name: "", price: "" });
  const [jobEditId, setJobEditId] = useState(null);
  const [specAdding, setSpecAdding] = useState(false);
  const [specForm, setSpecForm] = useState({ name: "", price: "" });
  const [specEditId, setSpecEditId] = useState(null);
  const [makingOdd, setMakingOdd] = useState(false);
  const [oddForm, setOddForm] = useState({ number: "", customer: "", address: "", lines: [{ desc: "", amount: "" }] });
  const [addLineFor, setAddLineFor] = useState(null);
  const [newLine, setNewLine] = useState({ desc: "", amount: "" });
  const [nuMsg, setNuMsg] = useState("");
  const [resetFor, setResetFor] = useState(null); const [resetVal, setResetVal] = useState("");
  const [calYM, setCalYM] = useState(() => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() }; });
  const [selDay, setSelDay] = useState(() => todayLocal());
  const [schedAdding, setSchedAdding] = useState(false);
  const [schedSite, setSchedSite] = useState(""); const [schedDate, setSchedDate] = useState("");
  const [schedTime, setSchedTime] = useState(""); const [schedWorkers, setSchedWorkers] = useState("Both");
  const [schedNote, setSchedNote] = useState("");
  const [editingSched, setEditingSched] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [siteQuery, setSiteQuery] = useState("");
  const loaded = useRef(false);
  const isAdmin = user.role === "admin";
  const can = (k) => isAdmin || !!(user.perms && user.perms[k]);

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(KEY, true);
        setData(migrate(r ? JSON.parse(r.value) : null));
      } catch {
        setData(migrate(null));
      } finally { loaded.current = true; }
    })();
  }, []);

  useEffect(() => {
    if (!loaded.current || !data) return;
    (async () => {
      try {
        const r = await window.storage.set(KEY, JSON.stringify(data), true);
        setSaveErr(!r);
      } catch { setSaveErr(true); }
    })();
  }, [data]);

  useEffect(() => {
    if (!printing) return;
    let cancelled = false;
    (async () => {
      try {
        await ensurePdfLibs();
        if (cancelled) return;
        const node = document.getElementById("mm-print-doc");
        if (!node) { setPrinting(false); return; }
        const canvas = await window.html2canvas(node, { scale: 2, backgroundColor: "#ffffff", useCORS: true });
        if (cancelled) return;
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({ unit: "pt", format: "a4" });
        const pw = pdf.internal.pageSize.getWidth();
        const ph = pdf.internal.pageSize.getHeight();
        const margin = 24;
        const iw = pw - margin * 2;
        const ih = (canvas.height * iw) / canvas.width;
        if (ih <= ph - margin * 2) {
          pdf.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", margin, margin, iw, ih);
        } else {
          const pageCanvasH = ((ph - margin * 2) * canvas.width) / iw;
          let sY = 0;
          while (sY < canvas.height) {
            const slice = document.createElement("canvas");
            slice.width = canvas.width;
            slice.height = Math.min(pageCanvasH, canvas.height - sY);
            const ctx = slice.getContext("2d");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, slice.width, slice.height);
            ctx.drawImage(canvas, 0, sY, canvas.width, slice.height, 0, 0, canvas.width, slice.height);
            const sH = (slice.height * iw) / canvas.width;
            if (sY > 0) pdf.addPage();
            pdf.addImage(slice.toDataURL("image/jpeg", 0.92), "JPEG", margin, margin, iw, sH);
            sY += slice.height;
          }
        }
        pdf.save(printName + ".pdf");
      } catch (e) {
        setPrintErr("Couldn't build the PDF automatically. Screenshot this view to save it, or try again.");
      } finally {
        if (!cancelled) setPrinting(false);
      }
    })();
    return () => { cancelled = true; };
  }, [printing, printName]);

  const s = data?.settings || DEFAULT_SETTINGS;
  const P = { ...DEFAULT_PRICES, ...(s.prices || {}) };
  const sites = data?.sites || [];
  const reports = data?.reports || [];
  const allVisits = useMemo(() => sites.flatMap((st) => (st.visits || []).map((v) => ({ ...v, site: st }))), [sites]);

  const totals = useMemo(() => {
    let rev = 0, paid = 0, isaac = 0, isaiah = 0, mgmt = 0, biz = 0;
    for (const v of allVisits) {
      const p = Number(v.price) || 0;
      rev += p; if (v.paid) paid += p;
      const sp = splitVisit(v, s);
      isaac += sp.isaac; isaiah += sp.isaiah; mgmt += sp.mgmt; biz += sp.business;
    }
    return { rev, paid, owed: rev - paid, isaac, isaiah, mgmt, biz };
  }, [allVisits, s]);

  const oddInvoices = data?.oddInvoices || [];
  const invoiceLines = data?.invoiceLines || {};
  const invoices = useMemo(() => {
    const map = {};
    for (const v of allVisits) {
      const inv = String(v.invoice || "").trim();
      if (!inv) continue;
      if (!map[inv]) map[inv] = { number: inv, customer: v.site.customer, address: v.site.address, lines: [], total: 0, allPaid: true, visitIds: [], odd: false };
      map[inv].lines.push({ desc: [workText(v), extrasText(v)].filter(Boolean).join(" · ") || "Tank service", sub: [v.date, v.site.address, v.site.tankSize ? v.site.tankSize + " gal" : ""].filter(Boolean).join(" · "), amount: v.price !== "" ? Number(v.price) : null });
      map[inv].total += Number(v.price) || 0;
      map[inv].visitIds.push(v.id);
      if (!v.paid) map[inv].allPaid = false;
    }
    // custom lines attached to normal invoices
    for (const [num, lines] of Object.entries(invoiceLines)) {
      if (!map[num]) continue; // only attach to invoices that exist
      for (const l of lines) {
        map[num].lines.push({ desc: l.desc, sub: "Added line", amount: Number(l.amount) || 0, customLineId: l.id });
        map[num].total += Number(l.amount) || 0;
      }
    }
    const normal = Object.values(map);
    // odd-job invoices as their own entries
    const odd = oddInvoices.map((o) => ({
      number: o.number || "ODD-" + o.id, customer: o.customer, address: o.address || "",
      lines: (o.lines || []).map((l) => ({ desc: l.desc, sub: "", amount: Number(l.amount) || 0 })),
      total: (o.lines || []).reduce((t, l) => t + (Number(l.amount) || 0), 0),
      allPaid: !!o.paid, visitIds: [], odd: true, oddId: o.id,
    }));
    return [...normal, ...odd].sort((a, b) => (Number(b.number) || 0) - (Number(a.number) || 0));
  }, [allVisits, invoiceLines, oddInvoices]);

  const period = useMemo(() => {
    const f = Number(from), t = Number(to);
    if (!from || !to || isNaN(f) || isNaN(t)) return null;
    let rev = 0, isaac = 0, isaiah = 0, mgmt = 0, biz = 0, count = 0;
    for (const v of allVisits) {
      const inv = Number(v.invoice);
      if (!v.invoice || isNaN(inv) || inv < f || inv > t) continue;
      count++; rev += Number(v.price) || 0;
      const sp = splitVisit(v, s);
      isaac += sp.isaac; isaiah += sp.isaiah; mgmt += sp.mgmt; biz += sp.business;
    }
    return { rev, isaac, isaiah, mgmt, biz, count };
  }, [from, to, allVisits, s]);

  const uninvoiced = allVisits.filter((v) => !String(v.invoice || "").trim());
  const totalMiles = useMemo(() => allVisits.reduce((t, v) => t + (Number(v.miles) || 0), 0), [allVisits]);
  const cpepDue = useMemo(() => {
    const today = todayLocal();
    const addMonths = (dstr, n) => { const d = new Date(dstr + "T00:00:00"); d.setMonth(d.getMonth() + n); const p = (x) => String(x).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
    const out = [];
    for (const st of sites) {
      let due = null;
      if (st.cpepNextDate) due = st.cpepNextDate;
      else if (st.cpepEveryMonths) {
        const cpepDates = (st.visits || []).filter((v) => v.cpep === "Yes" && v.cpepDate).map((v) => v.cpepDate).sort();
        const base = cpepDates.length ? cpepDates[cpepDates.length - 1] : null;
        if (base) due = addMonths(base, Number(st.cpepEveryMonths));
      }
      if (due && due <= addMonths(today, 1)) out.push({ site: st, due, overdue: due < today });
    }
    return out.sort((a, b) => a.due.localeCompare(b.due));
  }, [sites]);
  const monthlyMoney = useMemo(() => {
    const rows = {};
    const key = (dstr) => (dstr && dstr.length >= 7 ? dstr.slice(0, 7) : "no-date");
    for (const v of allVisits) {
      const k = key(v.date); rows[k] = rows[k] || { rev: 0, isaac: 0, isaiah: 0, mgmt: 0, biz: 0 };
      const p = Number(v.price) || 0; rows[k].rev += p;
      const sp = splitVisit(v, s); rows[k].isaac += sp.isaac; rows[k].isaiah += sp.isaiah; rows[k].mgmt += sp.mgmt; rows[k].biz += sp.business;
    }
    return Object.entries(rows).sort((a, b) => b[0].localeCompare(a[0]));
  }, [allVisits, s]);
  const suggestedInvNum = invoices.length ? String(Math.max(...invoices.map((i) => Number(i.number) || 0)) + 1) : "1013";

  // ---- mutations ----
  const upd = (fn) => setData((d) => fn(structuredClone(d)));
  // ----- inventory -----
  const inventory = data?.inventory || [];
  const savedJobs = data?.savedJobs || [];
  const specialtyWork = data?.specialtyWork || [];
  const addInvItem = (item) => upd((d) => { d.inventory.push({ ...item, id: d.nextInvId }); d.nextInvId++; return d; });
  const updInvItem = (id, patch) => upd((d) => { const it = d.inventory.find((x) => x.id === id); if (it) Object.assign(it, patch); return d; });
  const deleteInvItem = (id) => upd((d) => { d.inventory = d.inventory.filter((x) => x.id !== id); return d; });
  const addSavedJob = (job) => upd((d) => { d.savedJobs.push({ ...job, id: d.nextSavedJobId }); d.nextSavedJobId++; return d; });
  const updSavedJob = (id, patch) => upd((d) => { const j = d.savedJobs.find((x) => x.id === id); if (j) Object.assign(j, patch); return d; });
  const deleteSavedJob = (id) => upd((d) => { d.savedJobs = d.savedJobs.filter((x) => x.id !== id); return d; });
  const addSpecialtyWork = (job) => upd((d) => { d.specialtyWork.push({ ...job, id: d.nextSpecialtyId }); d.nextSpecialtyId++; return d; });
  const updSpecialtyWork = (id, patch) => upd((d) => { const j = d.specialtyWork.find((x) => x.id === id); if (j) Object.assign(j, patch); return d; });
  const deleteSpecialtyWork = (id) => upd((d) => { d.specialtyWork = d.specialtyWork.filter((x) => x.id !== id); return d; });
  // ----- odd-job invoices + custom lines on normal invoices -----
  const addOddInvoice = (form) => upd((d) => {
    const lines = (form.lines || []).filter((l) => l.desc || l.amount).map((l) => ({ desc: l.desc || "Item", amount: Number(l.amount) || 0 }));
    d.oddInvoices.unshift({ id: d.nextOddId, number: String(form.number || "").trim(), customer: form.customer, address: form.address || "", lines, paid: false, createdAt: todayLocal() });
    d.nextOddId++; return d;
  });
  const markOddPaid = (id, val) => upd((d) => { const o = d.oddInvoices.find((x) => x.id === id); if (o) o.paid = val; return d; });
  const deleteOddInvoice = (id) => { upd((d) => { d.oddInvoices = d.oddInvoices.filter((x) => x.id !== id); return d; }); setOpenInvoice(null); };
  // custom lines attach to a normal (visit-based) invoice by its number
  const addCustomLine = (invNumber, line) => upd((d) => {
    if (!d.invoiceLines) d.invoiceLines = {};
    const key = String(invNumber).trim();
    if (!d.invoiceLines[key]) d.invoiceLines[key] = [];
    d.invoiceLines[key].push({ id: "cl" + Date.now().toString(36), desc: line.desc || "Item", amount: Number(line.amount) || 0 });
    return d;
  });
  const removeCustomLine = (invNumber, lineId) => upd((d) => {
    const key = String(invNumber).trim();
    if (d.invoiceLines && d.invoiceLines[key]) d.invoiceLines[key] = d.invoiceLines[key].filter((l) => l.id !== lineId);
    return d;
  });
  const duplicateSite = (st) => upd((d) => { const copy = structuredClone(st); copy.id = d.nextSiteId; d.nextSiteId++; copy.customer = (copy.customer || "") + " (copy)"; copy.visits = []; d.sites.unshift(copy); setOpenSite(copy.id); return d; });
  const markSitePaid = (siteId, val) => upd((d) => { const st = d.sites.find((x) => x.id === siteId); if (st) for (const v of st.visits) v.paid = val; return d; });
  const createSite = (f) => upd((d) => { d.sites.unshift({ ...f, id: d.nextSiteId, visits: [] }); const id = d.nextSiteId; d.nextSiteId++; setOpenSite(id); setAddingSite(false); return d; });
  const saveSite = (f) => upd((d) => { const st = d.sites.find((x) => x.id === openSite); Object.assign(st, f); setEditingSite(false); return d; });
  const deleteSite = (id) => { upd((d) => { d.sites = d.sites.filter((x) => x.id !== id); return d; }); setOpenSite(null); };
  // Adjust inventory counts for the inventory-kind extras on a visit. sign=-1 to consume, +1 to give back.
  const applyStockDelta = (d, visit, sign) => {
    for (const e of (visit.extras || [])) {
      if (e.kind !== "inventory" || e.invId == null) continue;
      const it = d.inventory.find((x) => x.id === e.invId);
      if (it) it.qty = String((Number(it.qty) || 0) + sign * (Number(e.qty) || 1));
    }
  };
  const addVisit = (v) => upd((d) => { const st = d.sites.find((x) => x.id === openSite); st.visits.push({ ...v, id: d.nextVisitId }); d.nextVisitId++; applyStockDelta(d, v, -1); setAddingVisit(false); return d; });
  const saveVisit = (v) => upd((d) => {
    const st = d.sites.find((x) => x.id === openSite);
    const old = st.visits.find((x) => x.id === editingVisit);
    if (old) applyStockDelta(d, old, +1); // give back what the old version consumed
    applyStockDelta(d, v, -1);            // consume what the new version uses
    st.visits = st.visits.map((x) => (x.id === editingVisit ? { ...v, id: editingVisit } : x));
    setEditingVisit(null); return d;
  });
  const deleteVisit = (vid) => { upd((d) => { const st = d.sites.find((x) => x.id === openSite); const old = st.visits.find((x) => x.id === vid); if (old) applyStockDelta(d, old, +1); st.visits = st.visits.filter((x) => x.id !== vid); return d; }); setEditingVisit(null); };
  const setVisitInvoice = (ids, num) => upd((d) => { for (const st of d.sites) for (const v of st.visits) if (ids.includes(v.id)) v.invoice = num; return d; });
  const markInvoicePaid = (inv, paidVal) => upd((d) => { for (const st of d.sites) for (const v of st.visits) if (String(v.invoice).trim() === inv) v.paid = paidVal; return d; });
  const unassignInvoice = (inv) => {
    upd((d) => { for (const st of d.sites) for (const v of st.visits) if (String(v.invoice).trim() === inv) v.invoice = ""; return d; });
    setOpenInvoice(null);
  };
  const setRate = (k, v) => upd((d) => { d.settings[k] = v; return d; });
  const setPrice = (k, v) => upd((d) => { d.settings.prices = { ...DEFAULT_PRICES, ...(d.settings.prices || {}), [k]: v }; return d; });
  const deleteReport = (id) => { upd((d) => { d.reports = d.reports.filter((r) => r.id !== id); return d; }); setOpenReport(null); };

  const schedule = data?.schedule || [];
  const addSched = () => {
    if (!schedSite || !schedDate) return;
    upd((d) => {
      if (editingSched != null) {
        const t = d.schedule.find((x) => x.id === editingSched);
        if (t) { t.siteId = Number(schedSite); t.date = schedDate; t.time = schedTime; t.workers = schedWorkers; t.note = schedNote; }
      } else {
        d.schedule.push({ id: d.nextScheduleId, siteId: Number(schedSite), date: schedDate, time: schedTime, workers: schedWorkers, note: schedNote, done: false, by: user.username });
        d.nextScheduleId++;
      }
      return d;
    });
    setSchedAdding(false); setEditingSched(null); setSchedSite(""); setSchedDate(""); setSchedTime(""); setSchedNote(""); setSchedWorkers("Both");
    setSelDay(schedDate);
  };
  const startEditSched = (t) => {
    setEditingSched(t.id); setSchedSite(String(t.siteId)); setSchedDate(t.date);
    setSchedTime(t.time || ""); setSchedWorkers(t.workers || "Both"); setSchedNote(t.note || "");
    setSchedAdding(true);
  };
  const toggleSchedDone = (id) => upd((d) => { const t = d.schedule.find((x) => x.id === id); if (t) t.done = !t.done; return d; });
  const deleteSched = (id) => { upd((d) => { d.schedule = d.schedule.filter((x) => x.id !== id); return d; }); };

  const createInvoice = () => {
    const num = String(invNum).trim();
    if (!num || selVisits.length === 0) return;
    setVisitInvoice(selVisits, num);
    setMakingInvoice(false); setSelVisits([]); setInvNum(""); setOpenInvoice(num);
  };

  const createSiteReport = () => {
    const st = sites.find((x) => String(x.id) === String(pickSite));
    if (!st) return;
    upd((d) => {
      d.reports.unshift({
        id: d.nextReportId, type: "site",
        createdAt: new Date().toLocaleDateString(),
        title: (st.customer || "Tank") + (st.address ? " — " + st.address : ""),
        site: { ...st, visits: undefined }, visits: (st.visits || []).map((v) => ({ ...v })),
      });
      d.nextReportId++;
      return d;
    });
    setNewReport(null); setPickSite("");
  };

  const createSummaryReport = () => {
    const f = Number(sumFrom), t = Number(sumTo);
    const useRange = sumFrom !== "" && sumTo !== "" && !isNaN(f) && !isNaN(t);
    let rev = 0, paidV = 0, isaac = 0, isaiah = 0, mgmt = 0, biz = 0, count = 0;
    for (const v of allVisits) {
      if (useRange) {
        const inv = Number(v.invoice);
        if (!v.invoice || isNaN(inv) || inv < f || inv > t) continue;
      }
      count++; const p = Number(v.price) || 0;
      rev += p; if (v.paid) paidV += p;
      const sp = splitVisit(v, s);
      isaac += sp.isaac; isaiah += sp.isaiah; mgmt += sp.mgmt; biz += sp.business;
    }
    upd((d) => {
      d.reports.unshift({
        id: d.nextReportId, type: "summary",
        createdAt: new Date().toLocaleDateString(),
        title: useRange ? `Invoices ${sumFrom}–${sumTo}` : "All visits",
        data: { scope: useRange ? `Invoices ${sumFrom} to ${sumTo}` : "All visits to date", rev, paid: paidV, isaac, isaiah, mgmt, biz, count },
      });
      d.nextReportId++;
      return d;
    });
    setNewReport(null); setSumFrom(""); setSumTo("");
  };

  // ---- print-only render ----
  const printDoc = printing && (openInvoice || openReport != null);
  if (printDoc) {
    const inv = openInvoice && invoices.find((i) => i.number === openInvoice);
    const rep = openReport != null && reports.find((r) => r.id === openReport);
    return (
      <div style={{ background: "#FFFFFF", minHeight: "100vh", padding: 8, fontFamily: font.body }}>
        <div style={{ textAlign: "center", color: "#6B5B3E", fontSize: 13, padding: "6px 0 10px" }}>Building your PDF…</div>
        <div id="mm-print-doc" style={{ background: "#FFFFFF" }}>
          {inv ? <InvoiceDoc inv={inv} /> : rep ? (rep.type === "site" ? <SiteReportView r={rep} /> : <SummaryReportView r={rep} />) : null}
        </div>
      </div>
    );
  }

  if (!data) return (
    <div style={{ minHeight: "100vh", background: C.char, display: "flex", alignItems: "center", justifyContent: "center", color: C.parchDim, fontFamily: font.body }}>
      Loading the shop…
    </div>
  );

  const siteDetail = openSite != null && sites.find((x) => x.id === openSite);
  const invoiceDetail = openInvoice && invoices.find((i) => i.number === openInvoice);
  const reportDetail = openReport != null && reports.find((r) => r.id === openReport);

  const siteCard = (st) => {
    const visits = st.visits || [];
    const total = visits.reduce((t, v) => t + (Number(v.price) || 0), 0);
    const unbilled = visits.filter((v) => !String(v.invoice || "").trim()).length;
    return (
      <Card key={st.id} style={{ cursor: "pointer" }} onClick={() => setOpenSite(st.id)}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
          <div>
            <div style={{ fontWeight: 800, color: C.parch, fontSize: 16 }}>{st.customer || "No customer"}</div>
            <div style={{ color: C.parchDim, fontSize: 13, marginTop: 2 }}>{st.address}{st.multiTank ? " · " + (st.tanks || []).length + " tank" + ((st.tanks || []).length === 1 ? "" : "s") : (st.tankSize ? " · " + st.tankSize + " gal" : "")}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>{money(total)}</div>
            <div style={{ marginTop: 6, display: "flex", gap: 6, justifyContent: "flex-end", flexWrap: "wrap" }}>
              <Pill>{visits.length} visit{visits.length === 1 ? "" : "s"}</Pill>
              {unbilled > 0 ? <Pill color={C.red}>{unbilled} unbilled</Pill> : visits.length > 0 ? <Pill color={C.moss}>Billed</Pill> : null}
            </div>
          </div>
        </div>
      </Card>
    );
  };

  const visitCard = (v) => {
    const sp = splitVisit(v, s);
    return editingVisit === v.id ? (
      siteDetail.multiTank
        ? <MultiVisitForm key={v.id} site={siteDetail} initial={v} onSave={saveVisit} onCancel={() => setEditingVisit(null)} prices={P} savedJobs={savedJobs} inventory={inventory} specialty={specialtyWork} />
        : <VisitForm key={v.id} site={siteDetail} initial={v} onSave={saveVisit} onCancel={() => setEditingVisit(null)} prices={P} savedJobs={savedJobs} inventory={inventory} specialty={specialtyWork} />
    ) : (
      <Card key={v.id}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
          <div>
            <div style={{ fontWeight: 800, color: C.parch, fontSize: 15 }}>{v.date || "No date"}</div>
            <div style={{ color: C.parchDim, fontSize: 13, marginTop: 2 }}>{[workText(v), extrasText(v)].filter(Boolean).join(" · ") || "No work listed"}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>{v.price !== "" ? money(Number(v.price)) : "—"}</div>
            <div style={{ marginTop: 6, display: "flex", gap: 6, justifyContent: "flex-end", flexWrap: "wrap" }}>
              {v.cpep === "Yes" ? <Pill color={C.moss}>CPEP</Pill> : null}
              {v.invoice ? <Pill>#{v.invoice}</Pill> : <Pill color={C.parchDim}>Not invoiced</Pill>}
              <Pill color={v.paid ? C.moss : C.red}>{v.paid ? "Paid" : "Unpaid"}</Pill>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 10, paddingTop: 10, borderTop: `1px dashed ${C.line}`, fontSize: 12.5, color: C.parchDim, flexWrap: "wrap" }}>
          <span>{v.workers === "Both" ? "Isaac + Isaiah" : v.workers + " solo"}</span>
          <span style={{ color: C.brass }}>Isaac {money(sp.isaac)}</span>
          <span style={{ color: C.brass }}>Isaiah {money(sp.isaiah)}</span>
          <span>Mgmt {money(sp.mgmt)}</span>
          <span>Biz {money(sp.business)}</span>
        </div>
        {(v.photos || []).length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
            {v.photos.map((src, i) => (
              <img key={i} src={src} alt={"photo " + (i + 1)} onClick={() => setLightbox(src)}
                style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 6, border: `1px solid ${C.line}`, cursor: "pointer" }} />
            ))}
          </div>
        )}
        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          <Btn kind="ghost" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => setEditingVisit(v.id)}>Edit</Btn>
          <ConfirmBtn style={{ padding: "7px 12px", fontSize: 13, color: C.red, borderColor: C.red }} onConfirm={() => deleteVisit(v.id)}>Delete</ConfirmBtn>
        </div>
      </Card>
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: `radial-gradient(1200px 500px at 50% -100px, #2C2214, ${C.char})`, fontFamily: font.body, paddingBottom: 90 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Barlow:wght@400;600;800&display=swap');
        button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 2px solid ${C.ember}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
      `}</style>

      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px 10px" }}>
        <img src={LOGO} alt="Meeker Mayhem logo" style={{ width: 52, height: 52, borderRadius: 10, border: `2px solid ${C.emberDeep}`, objectFit: "cover" }} />
        <div>
          <div style={{ fontFamily: font.display, fontSize: 21, color: C.parch, lineHeight: 1 }}>
            MEEKER<span style={{ color: C.ember }}> MAYHEM</span>
          </div>
          <div style={{ fontSize: 10.5, letterSpacing: 2.4, color: C.brass, fontWeight: 700, marginTop: 3 }}>FAITH · FAMILY · FREEDOM</div>
        </div>
      </div>
      <div style={{ height: 3, background: `linear-gradient(90deg, transparent, ${C.ember}, transparent)`, margin: "0 16px 14px" }} />

      {saveErr && (
        <div style={{ margin: "0 16px 12px", padding: 10, borderRadius: 8, background: "#3A1F18", color: "#F0B9AD", fontSize: 13 }}>
          Couldn't save your last change. Check your connection and try again.
        </div>
      )}

      <div style={{ padding: "0 16px", maxWidth: 640, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>

        {/* HOME */}
        {tab === "home" && (<>
          {can("payroll") && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Stat label="Total revenue" value={money(totals.rev)} accent={C.ember} />
              <Stat label="Still owed to you" value={money(totals.owed)} accent={totals.owed > 0 ? C.red : C.moss} />
              <Stat label="Isaac earned" value={money(totals.isaac)} />
              <Stat label="Isaiah earned" value={money(totals.isaiah)} />
              <Stat label="Management 10%" value={money(totals.mgmt)} />
              <Stat label="Business keeps" value={money(totals.biz)} accent={C.moss} />
            </div>
          )}
          {can("sites") && <Btn onClick={() => { setTab("sites"); setAddingSite(true); setOpenSite(null); }}>+ New work site</Btn>}
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <div>
                <div style={{ fontWeight: 800, color: C.parch }}>Signed in: {user.username}</div>
                <div style={{ color: C.parchDim, fontSize: 12.5 }}>{isAdmin ? "Admin" : "User"} account</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Btn kind="ghost" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => { setShowPw(!showPw); setPwMsg(""); }}>Change password</Btn>
                <Btn kind="ghost" style={{ padding: "7px 12px", fontSize: 13 }} onClick={onLogout}>Log out</Btn>
              </div>
            </div>
            {showPw && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
                <Input type="password" placeholder="Current password" value={pwCur} onChange={(e) => setPwCur(e.target.value)} />
                <Input type="password" placeholder="New password" value={pwNew} onChange={(e) => setPwNew(e.target.value)} />
                {pwMsg && <div style={{ color: pwMsg.startsWith("Done") ? C.moss : C.red, fontSize: 13 }}>{pwMsg}</div>}
                <Btn onClick={async () => {
                  const err = await authApi.changeOwnPassword(user.id, pwCur, pwNew);
                  setPwMsg(err || "Done — password changed.");
                  if (!err) { setPwCur(""); setPwNew(""); }
                }}>Save new password</Btn>
              </div>
            )}
          </Card>
          {cpepDue.length > 0 && can("sites") && (
            <Card style={{ border: `1px solid ${C.ember}` }}>
              <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: C.ember, fontWeight: 700, marginBottom: 8 }}>CPEP inspections due</div>
              {cpepDue.map(({ site: st, due, overdue }) => (
                <button key={st.id} onClick={() => { setTab("sites"); setOpenSite(st.id); }} style={{
                  width: "100%", textAlign: "left", display: "flex", justifyContent: "space-between", gap: 8,
                  background: "transparent", border: "none", cursor: "pointer", padding: "6px 0",
                  color: C.parch, fontFamily: font.body, fontSize: 14, borderBottom: `1px dashed ${C.line}`,
                }}>
                  <span>{st.customer || "No customer"} <span style={{ color: C.parchDim }}>· {st.address}</span></span>
                  <span style={{ fontWeight: 800, whiteSpace: "nowrap", color: overdue ? C.red : C.brass }}>{overdue ? "Overdue " : "Due "}{due}</span>
                </button>
              ))}
            </Card>
          )}
          {sites.length > 0 && can("sites") && (<>
            <Label>Work sites</Label>
            {sites.slice(0, 3).map(siteCard)}
          </>)}
        </>)}

        {/* USERS (admin only) */}
        {tab === "users" && isAdmin && (<>
          <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>Add a user</div>
            <Row2>{[
              <><Label>Username</Label><Input placeholder="isaiah" value={nuName} onChange={(e) => setNuName(e.target.value)} /></>,
              <><Label>Temp password</Label><Input placeholder="They change it later" value={nuPass} onChange={(e) => setNuPass(e.target.value)} /></>,
            ]}</Row2>
            <div><Label>Role</Label><Toggle value={nuRole} onChange={setNuRole} options={["user", "admin"]} /></div>
            {nuRole === "user" && (
              <div>
                <Label>Allowed sections</Label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {[["sites", "Sites"], ["calendar", "Calendar"], ["invoices", "Invoices"], ["inventory", "Inventory"], ["reports", "Reports"], ["payroll", "Payroll"]].map(([k, l]) => {
                    const on = !!nuPerms[k];
                    return (
                      <button key={k} onClick={() => setNuPerms((p) => ({ ...p, [k]: !p[k] }))} style={{
                        padding: "9px 13px", borderRadius: 999, fontWeight: 700, fontSize: 13.5, fontFamily: font.body, cursor: "pointer",
                        background: on ? C.ember : C.char, color: on ? "#201406" : C.parchDim,
                        border: `1px solid ${on ? C.ember : C.line}`,
                      }}>{on ? "✓ " : ""}{l}</button>
                    );
                  })}
                </div>
              </div>
            )}
            <label style={{ display: "flex", alignItems: "center", gap: 10, color: C.parch, fontSize: 15 }}>
              <input type="checkbox" checked={nuApproved} onChange={(e) => setNuApproved(e.target.checked)} style={{ width: 20, height: 20, accentColor: C.ember }} />
              Approve now (they can log right in)
            </label>
            {nuMsg && <div style={{ color: C.red, fontSize: 13 }}>{nuMsg}</div>}
            <Btn onClick={async () => {
              const err = await authApi.addUser(nuName, nuPass, nuRole, nuPerms, nuApproved);
              setNuMsg(err || "");
              if (!err) { setNuName(""); setNuPass(""); setNuRole("user"); setNuApproved(false); setNuPerms({ sites: true, calendar: true, invoices: false, reports: false, payroll: false }); }
            }} disabled={!nuName.trim() || !nuPass}>Create user</Btn>
          </Card>
          <Label>Users</Label>
          {(authState.users || []).map((u) => {
            const lockedNow = u.lockUntil && Date.now() < u.lockUntil;
            const admins = (authState.users || []).filter((x) => x.role === "admin").length;
            return (
              <Card key={u.id} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 800, color: C.parch, fontSize: 15 }}>{u.username}{u.id === user.id ? " (you)" : ""}</div>
                    <div style={{ marginTop: 4, display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <Pill color={u.role === "admin" ? C.ember : C.brass}>{u.role}</Pill>
                      <Pill color={u.approved ? C.moss : C.red}>{u.approved ? "Approved" : "Waiting approval"}</Pill>
                      {lockedNow ? <Pill color={C.red}>Locked</Pill> : null}
                      {u.mustChange ? <Pill color={C.parchDim}>Temp password</Pill> : null}
                    </div>
                  </div>
                </div>
                {u.role === "user" && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {[["sites", "Sites"], ["calendar", "Calendar"], ["invoices", "Invoices"], ["inventory", "Inventory"], ["reports", "Reports"], ["payroll", "Payroll"]].map(([k, l]) => {
                      const on = !!(u.perms && u.perms[k]);
                      return (
                        <button key={k} onClick={() => authApi.setPerm(u.id, k, !on)} style={{
                          padding: "7px 11px", borderRadius: 999, fontWeight: 700, fontSize: 12.5, fontFamily: font.body, cursor: "pointer",
                          background: on ? C.ember : C.char, color: on ? "#201406" : C.parchDim,
                          border: `1px solid ${on ? C.ember : C.line}`,
                        }}>{on ? "✓ " : ""}{l}</button>
                      );
                    })}
                  </div>
                )}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  <Btn kind="dark" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => authApi.setApproved(u.id, !u.approved)}>{u.approved ? "Revoke access" : "Approve"}</Btn>
                  {u.id !== user.id && (
                    <Btn kind="dark" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => authApi.setRole(u.id, u.role === "admin" ? "user" : "admin")} disabled={u.role === "admin" && admins <= 1}>
                      {u.role === "admin" ? "Make user" : "Make admin"}
                    </Btn>
                  )}
                  <Btn kind="dark" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => { setResetFor(resetFor === u.id ? null : u.id); setResetVal(""); }}>Reset password</Btn>
                  {lockedNow ? <Btn kind="dark" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => authApi.unlock(u.id)}>Unlock now</Btn> : null}
                  {u.id !== user.id && !(u.role === "admin" && admins <= 1) && (
                    <ConfirmBtn style={{ padding: "7px 12px", fontSize: 13, color: C.red, borderColor: C.red }} onConfirm={() => authApi.removeUser(u.id)}>Delete</ConfirmBtn>
                  )}
                </div>
                {resetFor === u.id && (
                  <div style={{ display: "flex", gap: 8 }}>
                    <Input placeholder="New temp password" value={resetVal} onChange={(e) => setResetVal(e.target.value)} style={{ flex: 1 }} />
                    <Btn style={{ padding: "10px 14px" }} disabled={!resetVal} onClick={async () => { await authApi.resetPassword(u.id, resetVal); setResetFor(null); setResetVal(""); }}>Set</Btn>
                  </div>
                )}
              </Card>
            );
          })}
        </>)}

        {/* SITES LIST */}
        {tab === "sites" && can("sites") && !siteDetail && (() => {
          const q = siteQuery.trim().toLowerCase();
          const shown = !q ? sites : sites.filter((st) =>
            [st.customer, st.address, st.serial, st.mfr, st.tankType, st.fuelType, st.tankOwner, st.tankSize]
              .some((f) => String(f || "").toLowerCase().includes(q))
          );
          return (<>
            {addingSite ? <MultiSiteForm onSave={createSite} onCancel={() => setAddingSite(false)} /> : <Btn onClick={() => setAddingSite(true)}>+ New work site</Btn>}
            {!addingSite && sites.length > 0 && (
              <Input placeholder="🔍 Search sites — customer, address, serial #..." value={siteQuery} onChange={(e) => setSiteQuery(e.target.value)} />
            )}
            {sites.length === 0 && !addingSite && (
              <Card style={{ textAlign: "center", color: C.parchDim }}>No sites yet. Create one — then log a visit every time you go out to it.</Card>
            )}
            {!addingSite && q && (
              <div style={{ color: C.parchDim, fontSize: 12.5 }}>{shown.length} site{shown.length === 1 ? "" : "s"} match "{siteQuery}"</div>
            )}
            {!addingSite && q && shown.length === 0 && (
              <Card style={{ textAlign: "center", color: C.parchDim }}>Nothing matches. Check the spelling or clear the search.</Card>
            )}
            {!addingSite && shown.map(siteCard)}
          </>);
        })()}

        {/* SITE DETAIL */}
        {tab === "sites" && can("sites") && siteDetail && (<>
          <Btn kind="ghost" onClick={() => { setOpenSite(null); setEditingSite(false); setAddingVisit(false); setEditingVisit(null); }} style={{ alignSelf: "flex-start" }}>← All sites</Btn>
          {editingSite ? (
            siteDetail.multiTank
              ? <MultiSiteForm initial={siteDetail} onSave={saveSite} onCancel={() => setEditingSite(false)} />
              : <SiteForm initial={siteDetail} onSave={saveSite} onCancel={() => setEditingSite(false)} />
          ) : (<>
            <Card>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <div>
                  <div style={{ fontFamily: font.display, fontSize: 18, color: C.parch }}>{siteDetail.customer || "No customer"}</div>
                  <div style={{ color: C.parchDim, fontSize: 13, marginTop: 3 }}>{siteDetail.address}</div>
                  <div style={{ color: C.parchDim, fontSize: 12.5, marginTop: 6 }}>
                    {siteDetail.multiTank
                      ? ((siteDetail.tanks || []).length
                          ? (siteDetail.tanks || []).map((t, i) => (t.label || "Tank " + (i + 1)) + (t.tankSize ? " (" + t.tankSize + " gal)" : "")).join(" · ")
                          : "No tanks yet — tap Edit site to add them")
                      : ([siteDetail.tankSize && siteDetail.tankSize + " gal", siteDetail.tankType, siteDetail.serial && "S/N " + siteDetail.serial, siteDetail.mfr].filter(Boolean).join(" · ") || "No tank details yet")}
                  </div>
                </div>
                <Btn kind="ghost" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => setEditingSite(true)}>Edit site</Btn>
              </div>
            </Card>
            {addingVisit ? (
              siteDetail.multiTank
                ? <MultiVisitForm site={siteDetail} onSave={addVisit} onCancel={() => setAddingVisit(false)} prices={P} savedJobs={savedJobs} inventory={inventory} specialty={specialtyWork} />
                : <VisitForm site={siteDetail} onSave={addVisit} onCancel={() => setAddingVisit(false)} prices={P} savedJobs={savedJobs} inventory={inventory} specialty={specialtyWork} />
            ) : (
              <Btn onClick={() => setAddingVisit(true)}>+ Log a visit</Btn>
            )}
            <Label>Visits ({(siteDetail.visits || []).length})</Label>
            {(siteDetail.visits || []).length === 0 && !addingVisit && (
              <Card style={{ textAlign: "center", color: C.parchDim }}>No visits yet. Log one every time you go to this site.</Card>
            )}
            {[...(siteDetail.visits || [])].reverse().map(visitCard)}
            {(siteDetail.visits || []).length > 0 && (() => {
              const allPaid = siteDetail.visits.every((v) => v.paid);
              return <Btn kind="dark" onClick={() => markSitePaid(siteDetail.id, !allPaid)}>{allPaid ? "Mark whole site unpaid" : "Mark whole site paid"}</Btn>;
            })()}
            <Btn kind="ghost" onClick={() => duplicateSite(siteDetail)}>Duplicate this site</Btn>
            <ConfirmBtn style={{ color: C.red, borderColor: C.red }} onConfirm={() => deleteSite(siteDetail.id)}>Delete site</ConfirmBtn>
          </>)}
        </>)}

        {/* CALENDAR */}
        {tab === "calendar" && can("calendar") && (() => {
          const { y, m } = calYM;
          const first = new Date(y, m, 1);
          const startDow = first.getDay();
          const daysIn = new Date(y, m + 1, 0).getDate();
          const pad2 = (n) => String(n).padStart(2, "0");
          const dstr = (dd) => `${y}-${pad2(m + 1)}-${pad2(dd)}`;
          const monthName = first.toLocaleString(undefined, { month: "long", year: "numeric" });
          const todayStr = todayLocal();
          const byDay = {};
          for (const t of schedule) { (byDay[t.date] = byDay[t.date] || []).push(t); }
          const dayTrips = (schedule.filter((t) => t.date === selDay)).sort((a, b) => (a.time || "").localeCompare(b.time || ""));
          const upcoming = schedule.filter((t) => !t.done && t.date >= todayStr).sort((a, b) => a.date.localeCompare(b.date) || (a.time || "").localeCompare(b.time || ""));
          const siteOf = (t) => sites.find((x) => x.id === t.siteId);
          const tripCard = (t) => {
            const st = siteOf(t);
            return (
              <Card key={t.id} style={{ opacity: t.done ? 0.65 : 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 800, color: C.parch, fontSize: 15, textDecoration: t.done ? "line-through" : "none" }}>{st ? (st.customer || "No customer") : "Site removed"}</div>
                    <div style={{ color: C.parchDim, fontSize: 13, marginTop: 2 }}>{st?.address}{st?.tankSize ? " · " + st.tankSize + " gal" : ""}</div>
                    <div style={{ color: C.parchDim, fontSize: 12.5, marginTop: 4 }}>{t.date}{t.time ? " · " + t.time : ""} · {t.workers === "Both" ? "Isaac + Isaiah" : t.workers}{t.note ? " · " + t.note : ""}</div>
                    <div style={{ color: C.brass, fontSize: 11.5, marginTop: 3 }}>Scheduled by {t.by}</div>
                  </div>
                  <Pill color={t.done ? C.moss : C.ember}>{t.done ? "Done" : "Planned"}</Pill>
                </div>
                {t.done && <div style={{ color: C.moss, fontSize: 12.5, marginTop: 8 }}>Checked off — remember to log the visit under the site when you get a chance.</div>}
                <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                  <Btn kind="dark" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => toggleSchedDone(t.id)}>{t.done ? "Mark not done" : "Mark done"}</Btn>
                  <Btn kind="ghost" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => startEditSched(t)}>Edit</Btn>
                  {st && can("sites") && <Btn kind="ghost" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => { setTab("sites"); setOpenSite(st.id); }}>Open site</Btn>}
                  <ConfirmBtn style={{ padding: "7px 12px", fontSize: 13, color: C.red, borderColor: C.red }} onConfirm={() => deleteSched(t.id)}>Remove</ConfirmBtn>
                </div>
              </Card>
            );
          };
          return (<>
            {!schedAdding && <Btn onClick={() => { setEditingSched(null); setSchedSite(""); setSchedTime(""); setSchedNote(""); setSchedWorkers("Both"); setSchedAdding(true); setSchedDate(selDay); }}>+ Schedule a trip</Btn>}
            {!schedAdding && (
              <div>
                <Label>Go to a date</Label>
                <Input type="date" value={selDay} onChange={(e) => {
                  const ds = e.target.value;
                  if (!ds) return;
                  setSelDay(ds);
                  const [yy, mm] = ds.split("-").map(Number);
                  setCalYM({ y: yy, m: mm - 1 });
                }} />
              </div>
            )}
            {schedAdding && (
              <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>{editingSched != null ? "Edit trip" : "Schedule a trip"}</div>
                <div>
                  <Label>Site</Label>
                  <select value={schedSite} onChange={(e) => setSchedSite(e.target.value)} style={{
                    width: "100%", background: C.char, color: C.parch, border: `1px solid ${C.line}`,
                    borderRadius: 8, padding: "10px 12px", fontSize: 16, fontFamily: font.body,
                  }}>
                    <option value="">Choose a site…</option>
                    {sites.map((st) => <option key={st.id} value={st.id}>{(st.customer || "no customer") + (st.address ? " — " + st.address : "")}</option>)}
                  </select>
                </div>
                <Row2>{[
                  <><Label>Date</Label><Input type="date" value={schedDate} onChange={(e) => setSchedDate(e.target.value)} /></>,
                  <><Label>Time (optional)</Label><Input type="time" value={schedTime} onChange={(e) => setSchedTime(e.target.value)} /></>,
                ]}</Row2>
                <div><Label>Who's going</Label><Toggle value={schedWorkers} onChange={setSchedWorkers} options={["Isaac", "Isaiah", "Both"]} /></div>
                <div><Label>Plan / note</Label><Input placeholder="Wash + prep, bring Kem Bond..." value={schedNote} onChange={(e) => setSchedNote(e.target.value)} /></div>
                <div style={{ display: "flex", gap: 10 }}>
                  <Btn style={{ flex: 1 }} onClick={addSched} disabled={!schedSite || !schedDate}>{editingSched != null ? "Save changes" : "Add to calendar"}</Btn>
                  <Btn kind="ghost" onClick={() => { setSchedAdding(false); setEditingSched(null); }}>Cancel</Btn>
                </div>
              </Card>
            )}
            <Card>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <Btn kind="ghost" style={{ padding: "6px 12px" }} onClick={() => setCalYM(({ y, m }) => (m === 0 ? { y: y - 1, m: 11 } : { y, m: m - 1 }))}>‹</Btn>
                <div style={{ fontFamily: font.display, fontSize: 16, color: C.parch }}>{monthName}</div>
                <Btn kind="ghost" style={{ padding: "6px 12px" }} onClick={() => setCalYM(({ y, m }) => (m === 11 ? { y: y + 1, m: 0 } : { y, m: m + 1 }))}>›</Btn>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                  <div key={i} style={{ textAlign: "center", color: C.brass, fontSize: 11, fontWeight: 800 }}>{d}</div>
                ))}
                {Array.from({ length: startDow }).map((_, i) => <div key={"e" + i} />)}
                {Array.from({ length: daysIn }).map((_, i) => {
                  const dd = i + 1, ds = dstr(dd);
                  const trips = byDay[ds] || [];
                  const isSel = ds === selDay, isToday = ds === todayStr;
                  const allDone = trips.length > 0 && trips.every((t) => t.done);
                  return (
                    <button key={dd} onClick={() => setSelDay(ds)} style={{
                      aspectRatio: "1", borderRadius: 8, cursor: "pointer", fontFamily: font.body, fontSize: 13, fontWeight: 700,
                      background: isSel ? C.ember : isToday ? C.bark2 : "transparent",
                      color: isSel ? "#201406" : C.parch,
                      border: `1px solid ${isSel ? C.ember : isToday ? C.brass : "transparent"}`,
                      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, padding: 0,
                    }}>
                      {dd}
                      {trips.length > 0 && <span style={{ width: 6, height: 6, borderRadius: 99, background: isSel ? "#201406" : allDone ? C.moss : C.ember }} />}
                    </button>
                  );
                })}
              </div>
            </Card>
            <Label>{selDay === todayStr ? "Today" : selDay}</Label>
            {dayTrips.length === 0 && <Card style={{ textAlign: "center", color: C.parchDim }}>Nothing scheduled this day.</Card>}
            {dayTrips.map(tripCard)}
            {upcoming.length > 0 && (<>
              <Label>Coming up</Label>
              {upcoming.slice(0, 6).map(tripCard)}
            </>)}
          </>);
        })()}

        {/* INVOICES */}
        {tab === "invoices" && can("invoices") && !invoiceDetail && (<>
          {!makingInvoice && (() => {
            const unpaid = invoices.filter((i) => !i.allPaid);
            const owedTotal = unpaid.reduce((t, i) => t + i.total, 0);
            if (unpaid.length === 0) return null;
            return (
              <Card style={{ border: `1px solid ${C.red}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: C.brass, fontWeight: 700 }}>Who owes you</div>
                  <div style={{ fontFamily: font.display, fontSize: 20, color: C.red }}>{money(owedTotal)}</div>
                </div>
                <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 6 }}>
                  {unpaid.map((i) => (
                    <button key={i.number} onClick={() => setOpenInvoice(i.number)} style={{
                      textAlign: "left", display: "flex", justifyContent: "space-between", gap: 8,
                      background: "transparent", border: "none", cursor: "pointer", padding: "4px 0",
                      color: C.parch, fontFamily: font.body, fontSize: 14, borderBottom: `1px dashed ${C.line}`,
                    }}>
                      <span>{i.customer || "No customer"} <span style={{ color: C.parchDim }}>· #{i.number}</span></span>
                      <span style={{ fontWeight: 800, whiteSpace: "nowrap" }}>{money(i.total)}</span>
                    </button>
                  ))}
                </div>
              </Card>
            );
          })()}
          {!makingInvoice && !makingOdd && (
            <div style={{ display: "flex", gap: 10 }}>
              <Btn style={{ flex: 1 }} onClick={() => { setMakingInvoice(true); setInvNum(suggestedInvNum); setSelVisits([]); }}>+ Make an invoice</Btn>
              <Btn kind="dark" style={{ flex: 1 }} onClick={() => { setMakingOdd(true); setOddForm({ number: suggestedInvNum, customer: "", address: "", lines: [{ desc: "", amount: "" }] }); }}>+ Odd job</Btn>
            </div>
          )}
          {makingOdd && (
            <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>Odd-job invoice</div>
              <div style={{ color: C.parchDim, fontSize: 12.5 }}>For work that has nothing to do with a tank. Build it from scratch.</div>
              <Row2>{[
                <><Label>Invoice #</Label><Input inputMode="numeric" value={oddForm.number} onChange={(e) => setOddForm((p) => ({ ...p, number: e.target.value }))} /></>,
                <><Label>Customer</Label><Input value={oddForm.customer} onChange={(e) => setOddForm((p) => ({ ...p, customer: e.target.value }))} /></>,
              ]}</Row2>
              <div><Label>Address (optional)</Label><Input value={oddForm.address} onChange={(e) => setOddForm((p) => ({ ...p, address: e.target.value }))} /></div>
              <Label>Line items</Label>
              {oddForm.lines.map((l, i) => (
                <div key={i} style={{ display: "flex", gap: 8 }}>
                  <Input placeholder="Mowed the lot, hauled debris…" value={l.desc} onChange={(e) => setOddForm((p) => { const lines = [...p.lines]; lines[i] = { ...lines[i], desc: e.target.value }; return { ...p, lines }; })} />
                  <Input inputMode="decimal" placeholder="$" style={{ width: 90 }} value={l.amount} onChange={(e) => setOddForm((p) => { const lines = [...p.lines]; lines[i] = { ...lines[i], amount: e.target.value }; return { ...p, lines }; })} />
                  {oddForm.lines.length > 1 && <button onClick={() => setOddForm((p) => ({ ...p, lines: p.lines.filter((_, x) => x !== i) }))} style={{ background: "none", border: "none", color: C.red, cursor: "pointer", fontSize: 20, fontWeight: 800 }}>×</button>}
                </div>
              ))}
              <Btn kind="ghost" style={{ padding: "8px 12px", fontSize: 13, alignSelf: "flex-start" }} onClick={() => setOddForm((p) => ({ ...p, lines: [...p.lines, { desc: "", amount: "" }] }))}>+ Add line</Btn>
              <div style={{ color: C.parchDim, fontSize: 13 }}>Total {money(oddForm.lines.reduce((t, l) => t + (Number(l.amount) || 0), 0))}</div>
              <div style={{ display: "flex", gap: 10 }}>
                <Btn style={{ flex: 1 }} disabled={!String(oddForm.number).trim() || !oddForm.customer.trim() || !oddForm.lines.some((l) => l.desc || l.amount)} onClick={() => { addOddInvoice(oddForm); setMakingOdd(false); }}>Create odd-job invoice</Btn>
                <Btn kind="ghost" onClick={() => setMakingOdd(false)}>Cancel</Btn>
              </div>
            </Card>
          )}
          {makingInvoice && (
            <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>Make an invoice</div>
              <div><Label>Invoice #</Label><Input inputMode="numeric" value={invNum} onChange={(e) => setInvNum(e.target.value)} /></div>
              <Label>Pick the visits to bill — one, or the whole site</Label>
              {uninvoiced.length === 0 && <div style={{ color: C.parchDim, fontSize: 13 }}>Every visit is already billed. Log a visit first, then come back.</div>}
              {uninvoiced.map((v) => {
                const on = selVisits.includes(v.id);
                return (
                  <button key={v.id} onClick={() => setSelVisits((p) => (on ? p.filter((i) => i !== v.id) : [...p, v.id]))} style={{
                    textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8,
                    background: on ? C.bark2 : C.char, border: `1px solid ${on ? C.ember : C.line}`, borderRadius: 8,
                    padding: "10px 12px", cursor: "pointer", color: C.parch, fontFamily: font.body,
                  }}>
                    <span style={{ fontSize: 14 }}>
                      <b>{v.site.customer || "No customer"}</b>
                      <span style={{ color: C.parchDim }}> · {v.date}{workText(v) ? " · " + workText(v) : ""}</span>
                    </span>
                    <span style={{ fontWeight: 800, color: on ? C.ember : C.parchDim, whiteSpace: "nowrap" }}>
                      {on ? "✓ " : ""}{v.price !== "" ? money(Number(v.price)) : "—"}
                    </span>
                  </button>
                );
              })}
              {selVisits.length > 0 && (
                <div style={{ color: C.parchDim, fontSize: 13 }}>
                  {selVisits.length} visit{selVisits.length > 1 ? "s" : ""} · total {money(uninvoiced.filter((v) => selVisits.includes(v.id)).reduce((t, v) => t + (Number(v.price) || 0), 0))}
                </div>
              )}
              <div style={{ display: "flex", gap: 10 }}>
                <Btn style={{ flex: 1 }} onClick={createInvoice} disabled={!String(invNum).trim() || selVisits.length === 0}>Create invoice</Btn>
                <Btn kind="ghost" onClick={() => { setMakingInvoice(false); setSelVisits([]); }}>Cancel</Btn>
              </div>
            </Card>
          )}
          {invoices.length === 0 && !makingInvoice && (
            <Card style={{ textAlign: "center", color: C.parchDim }}>
              No invoices yet. Log visits at your sites, then tap "Make an invoice" to bill them.
            </Card>
          )}
          {invoices.map((inv) => (
            <Card key={inv.number} style={{ cursor: "pointer" }} onClick={() => setOpenInvoice(inv.number)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>Invoice #{inv.number}</div>
                  <div style={{ color: C.parchDim, fontSize: 13, marginTop: 2 }}>{inv.customer}{inv.odd ? " · odd job" : " · " + inv.lines.length + " line" + (inv.lines.length === 1 ? "" : "s")}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 800, color: C.parch, fontSize: 17 }}>{money(inv.total)}</div>
                  <div style={{ marginTop: 4 }}><Pill color={inv.allPaid ? C.moss : C.red}>{inv.allPaid ? "Paid" : "Unpaid"}</Pill></div>
                </div>
              </div>
            </Card>
          ))}
        </>)}

        {tab === "invoices" && can("invoices") && invoiceDetail && (<>
          <Btn kind="ghost" onClick={() => setOpenInvoice(null)} style={{ alignSelf: "flex-start" }}>← All invoices</Btn>
          <InvoiceDoc inv={invoiceDetail} />
          {!invoiceDetail.odd && (
            <Card style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <Label>Add a custom line to this invoice</Label>
              {(invoiceLines[String(invoiceDetail.number).trim()] || []).length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {(invoiceLines[String(invoiceDetail.number).trim()] || []).map((l) => (
                    <div key={l.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, fontSize: 13.5, color: C.parch }}>
                      <span>{l.desc} — {money(Number(l.amount) || 0)}</span>
                      <button onClick={() => removeCustomLine(invoiceDetail.number, l.id)} style={{ background: "none", border: "none", color: C.red, cursor: "pointer", fontSize: 18, fontWeight: 800 }}>×</button>
                    </div>
                  ))}
                </div>
              )}
              <div style={{ display: "flex", gap: 8 }}>
                <Input placeholder="Description" value={addLineFor === invoiceDetail.number ? newLine.desc : ""} onChange={(e) => { setAddLineFor(invoiceDetail.number); setNewLine((p) => ({ ...p, desc: e.target.value })); }} />
                <Input inputMode="decimal" placeholder="$" style={{ width: 90 }} value={addLineFor === invoiceDetail.number ? newLine.amount : ""} onChange={(e) => { setAddLineFor(invoiceDetail.number); setNewLine((p) => ({ ...p, amount: e.target.value })); }} />
                <Btn kind="dark" style={{ padding: "9px 12px", fontSize: 13 }} disabled={addLineFor !== invoiceDetail.number || (!newLine.desc && !newLine.amount)} onClick={() => { addCustomLine(invoiceDetail.number, newLine); setNewLine({ desc: "", amount: "" }); setAddLineFor(null); }}>Add</Btn>
              </div>
            </Card>
          )}
          <div style={{ display: "flex", gap: 10 }}>
            <Btn style={{ flex: 1 }} onClick={() => invoiceDetail.odd ? markOddPaid(invoiceDetail.oddId, !invoiceDetail.allPaid) : markInvoicePaid(invoiceDetail.number, !invoiceDetail.allPaid)}>
              {invoiceDetail.allPaid ? "Mark unpaid" : "Mark paid"}
            </Btn>
            <Btn kind="dark" style={{ flex: 1 }} onClick={() => { setPrintErr(""); setPrintName("MeekersMayhem-Invoice-" + invoiceDetail.number); setPrinting(true); }}>Save / send PDF</Btn>
          </div>
          {invoiceDetail.odd
            ? <ConfirmBtn style={{ color: C.red, borderColor: C.red }} onConfirm={() => deleteOddInvoice(invoiceDetail.oddId)}>Delete this odd-job invoice</ConfirmBtn>
            : <ConfirmBtn style={{ color: C.red, borderColor: C.red }} onConfirm={() => unassignInvoice(invoiceDetail.number)}>Remove invoice (keep visits)</ConfirmBtn>}
          {printErr && <div style={{ color: C.red, fontSize: 13 }}>{printErr}</div>}
        </>)}

        {/* REPORTS */}
        {tab === "reports" && can("reports") && reportDetail && (<>
          <Btn kind="ghost" onClick={() => setOpenReport(null)} style={{ alignSelf: "flex-start" }}>← Report log</Btn>
          {reportDetail.type === "site" ? <SiteReportView r={reportDetail} /> : <SummaryReportView r={reportDetail} />}
          <Btn kind="dark" onClick={() => { setPrintErr(""); setPrintName("MeekersMayhem-" + (reportDetail.type === "site" ? "Report" : "Summary") + "-" + reportDetail.id); setPrinting(true); }}>Save / send PDF</Btn>
          <ConfirmBtn style={{ color: C.red, borderColor: C.red }} onConfirm={() => deleteReport(reportDetail.id)}>Delete report</ConfirmBtn>
          {printErr && <div style={{ color: C.red, fontSize: 13 }}>{printErr}</div>}
        </>)}

        {tab === "reports" && can("reports") && !reportDetail && (<>
          {newReport === null && (
            <div style={{ display: "flex", gap: 10 }}>
              <Btn style={{ flex: 1 }} onClick={() => setNewReport("site")}>+ Site report</Btn>
              <Btn style={{ flex: 1 }} kind="dark" onClick={() => setNewReport("summary")}>+ Business summary</Btn>
            </div>
          )}
          {newReport === "site" && (
            <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>New site report</div>
              <div style={{ color: C.parchDim, fontSize: 13 }}>Pick a site — the report covers the tank details plus every visit: work done, condition checks, CPEP inspections, and notes.</div>
              <select value={pickSite} onChange={(e) => setPickSite(e.target.value)} style={{
                width: "100%", background: C.char, color: C.parch, border: `1px solid ${C.line}`,
                borderRadius: 8, padding: "10px 12px", fontSize: 16, fontFamily: font.body,
              }}>
                <option value="">Choose a site…</option>
                {sites.map((st) => (
                  <option key={st.id} value={st.id}>
                    {(st.customer || "no customer") + (st.address ? " — " + st.address : "") + " (" + (st.visits || []).length + " visits)"}
                  </option>
                ))}
              </select>
              <div style={{ display: "flex", gap: 10 }}>
                <Btn style={{ flex: 1 }} onClick={createSiteReport} disabled={!pickSite}>Create report</Btn>
                <Btn kind="ghost" onClick={() => { setNewReport(null); setPickSite(""); }}>Cancel</Btn>
              </div>
            </Card>
          )}
          {newReport === "summary" && (
            <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>New business summary</div>
              <div style={{ color: C.parchDim, fontSize: 13 }}>Enter an invoice range, or leave blank to cover every visit to date.</div>
              <Row2>{[
                <><Label>From invoice #</Label><Input inputMode="numeric" placeholder="1000" value={sumFrom} onChange={(e) => setSumFrom(e.target.value)} /></>,
                <><Label>To invoice #</Label><Input inputMode="numeric" placeholder="1008" value={sumTo} onChange={(e) => setSumTo(e.target.value)} /></>,
              ]}</Row2>
              <div style={{ display: "flex", gap: 10 }}>
                <Btn style={{ flex: 1 }} onClick={createSummaryReport}>Create report</Btn>
                <Btn kind="ghost" onClick={() => setNewReport(null)}>Cancel</Btn>
              </div>
            </Card>
          )}
          <Label>Report log</Label>
          {reports.length === 0 && (
            <Card style={{ textAlign: "center", color: C.parchDim }}>No reports yet. Create one above — it'll be saved here for the record.</Card>
          )}
          {reports.map((r) => (
            <Card key={r.id} style={{ cursor: "pointer" }} onClick={() => setOpenReport(r.id)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <div>
                  <div style={{ fontWeight: 800, color: C.parch, fontSize: 15 }}>{r.title}</div>
                  <div style={{ color: C.parchDim, fontSize: 12.5, marginTop: 2 }}>Created {r.createdAt}</div>
                </div>
                <Pill color={r.type === "site" ? C.moss : C.ember}>{r.type === "site" ? "Site" : "Summary"}</Pill>
              </div>
            </Card>
          ))}
        </>)}

        {/* HELP */}
        {tab === "help" && (() => {
          const Step = ({ n, title, children }) => (
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: "0 0 auto", width: 30, height: 30, borderRadius: 99, background: C.ember, color: "#201406", fontWeight: 800, fontFamily: font.display, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{n}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, color: C.parch, fontSize: 15, marginBottom: 3 }}>{title}</div>
                <div style={{ color: C.parchDim, fontSize: 13.5, lineHeight: 1.5 }}>{children}</div>
              </div>
            </div>
          );
          const HelpCard = ({ title, tag, children }) => (
            <Card style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>{title}</div>
                {tag ? <Pill>{tag}</Pill> : null}
              </div>
              {children}
            </Card>
          );
          return (<>
            <Card style={{ background: `linear-gradient(160deg, ${C.bark2}, ${C.bark})`, textAlign: "center" }}>
              <img src={LOGO} alt="logo" style={{ width: 64, height: 64, borderRadius: 12, border: `2px solid ${C.emberDeep}`, objectFit: "cover" }} />
              <div style={{ fontFamily: font.display, fontSize: 20, color: C.parch, marginTop: 8 }}>How this app works</div>
              <div style={{ color: C.parchDim, fontSize: 13.5, marginTop: 6, lineHeight: 1.5 }}>
                New here? Read this once and you'll know the whole thing. The short version: you make a <b style={{ color: C.parch }}>site</b> for each tank, log a <b style={{ color: C.parch }}>visit</b> every time you go out to it, then turn those visits into an <b style={{ color: C.parch }}>invoice</b> to get paid.
              </div>
            </Card>

            <HelpCard title="The big picture" tag="Start here">
              <div style={{ color: C.parchDim, fontSize: 13.5, lineHeight: 1.6 }}>
                A tank job isn't one trip — you usually go out two or three times (wash day, paint day, top-coat day). So the app is built around that:
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <Step n="1" title="Make a Site">One per tank. You enter the customer and tank details once — they never get retyped.</Step>
                <Step n="2" title="Log a Visit each trip">Every time you drive out, you add a visit: the date, who went, and what you did. The app works out the price and everyone's pay for that trip.</Step>
                <Step n="3" title="Make an Invoice">When the job's done, pick the visits you want to bill and the app builds the invoice. Save it as a PDF to text or email the customer.</Step>
                <Step n="4" title="Run Payroll">Enter the invoice range for a pay period and it tells you exactly what to pay each person.</Step>
              </div>
            </HelpCard>

            {can("sites") && (
              <HelpCard title="Sites & Visits" tag="Sites tab">
                <div style={{ color: C.parchDim, fontSize: 13.5, lineHeight: 1.6 }}>
                  Tap <b style={{ color: C.parch }}>+ New work site</b> and fill in the customer, address, and tank size. The tank details and asset tags are tucked in drop-down sections — tap to open them if you need them.
                  <br /><br />
                  Open a site and tap <b style={{ color: C.parch }}>+ Log a visit</b> for each trip. Check off the work you did (Wash, Prep, Kem Bond, etc.) and the <b style={{ color: C.parch }}>price fills in by itself</b> from your rate sheet. If a job needs a different number, tap <b style={{ color: C.parch }}>Manual override</b> and type your own.
                  <br /><br />
                  You can snap up to <b style={{ color: C.parch }}>8 photos</b> per visit — handy for before/after shots. There's also a search bar to find any site by customer, address, or serial number.
                </div>
              </HelpCard>
            )}

            {can("sites") && (
              <HelpCard title="A couple things worth knowing" tag="Pricing">
                <div style={{ color: C.parchDim, fontSize: 13.5, lineHeight: 1.6 }}>
                  <b style={{ color: C.parch }}>Painting is split across two visits.</b> The Kem Bond trip charges half the paint price, and the enamel top-coat trip charges the other half — so whoever does each trip earns money for it.
                  <br /><br />
                  <b style={{ color: C.parch }}>Pay depends on who shows up.</b> If both of you work a visit, each gets 30% of that visit's price. If one goes solo, that person gets 60%. Management always takes 10%, and the business keeps the rest.
                </div>
              </HelpCard>
            )}

            {can("calendar") && (
              <HelpCard title="Calendar" tag="Cal tab">
                <div style={{ color: C.parchDim, fontSize: 13.5, lineHeight: 1.6 }}>
                  Plan your trips here. Tap <b style={{ color: C.parch }}>+ Schedule a trip</b>, pick a site, set the day and who's going. Days with something planned show a dot on the calendar.
                  <br /><br />
                  When you finish a job, tap <b style={{ color: C.parch }}>Mark done</b> — that just checks it off the plan. It does <i>not</i> log the visit for you, so remember to open the site and log the visit for real (that's what keeps the money and pay right).
                </div>
              </HelpCard>
            )}

            {can("invoices") && (
              <HelpCard title="Invoices" tag="Invoices tab">
                <div style={{ color: C.parchDim, fontSize: 13.5, lineHeight: 1.6 }}>
                  Visits sit unbilled until you're ready. Tap <b style={{ color: C.parch }}>+ Make an invoice</b>, and it shows every visit that hasn't been billed. Check the ones you want — one visit, or the whole site — and create it.
                  <br /><br />
                  Open any invoice and tap <b style={{ color: C.parch }}>Save / send PDF</b> to get a clean file you can text or email. When the customer pays, hit <b style={{ color: C.parch }}>Mark paid</b>. The red <b style={{ color: C.parch }}>Who owes you</b> box at the top adds up everything still unpaid.
                </div>
              </HelpCard>
            )}

            {can("reports") && (
              <HelpCard title="Reports" tag="Reports tab">
                <div style={{ color: C.parchDim, fontSize: 13.5, lineHeight: 1.6 }}>
                  Two kinds. A <b style={{ color: C.parch }}>Site report</b> is a full service record for a tank — every visit, condition checks, CPEP inspections, and photos — that you can PDF to the customer. A <b style={{ color: C.parch }}>Business summary</b> totals revenue and pay for a stretch of invoices. Every report you make is saved in the log for your records.
                </div>
              </HelpCard>
            )}

            {can("payroll") && (
              <HelpCard title="Payroll" tag="Payroll tab">
                <div style={{ color: C.parchDim, fontSize: 13.5, lineHeight: 1.6 }}>
                  <b style={{ color: C.parch }}>Income by month</b> at the top breaks down revenue and each person's pay. Below that, enter a <b style={{ color: C.parch }}>From / To invoice #</b> range for a pay period and it shows exactly what to pay Isaac, Isaiah, and management.
                  <br /><br />
                  Your <b style={{ color: C.parch }}>rate sheet and pay percentages</b> live at the bottom of this tab — change a price there and new visits use it.
                </div>
              </HelpCard>
            )}

            {isAdmin && (
              <HelpCard title="Users (admin only)" tag="Users tab">
                <div style={{ color: C.parchDim, fontSize: 13.5, lineHeight: 1.6 }}>
                  You control who gets in. Add a person with a temporary password, and they set their own on first login. Flip <b style={{ color: C.parch }}>Approve</b> to let them in, or revoke it to lock them out. For each person you choose which tabs they can see, and you can reset a password or unlock someone who got locked out after five wrong tries.
                </div>
              </HelpCard>
            )}

            <HelpCard title="Handy to know">
              <div style={{ color: C.parchDim, fontSize: 13.5, lineHeight: 1.6 }}>
                • <b style={{ color: C.parch }}>Delete buttons ask twice.</b> The first tap turns the button red — tap again to confirm. That's on purpose so nothing gets deleted by accident.
                <br /><br />
                • <b style={{ color: C.parch }}>Everything saves on its own</b> and is shared, so what you log shows up for the whole crew.
                <br /><br />
                • <b style={{ color: C.parch }}>Change your password anytime</b> from the Home screen.
              </div>
            </HelpCard>

            <div style={{ textAlign: "center", color: C.brass, fontSize: 11, letterSpacing: 2, fontWeight: 700, padding: "4px 0 8px" }}>FAITH · FAMILY · FREEDOM</div>
          </>);
        })()}

        {/* INVENTORY */}
        {tab === "inventory" && can("inventory") && (<>
          <div style={{ fontFamily: font.display, fontSize: 20, color: C.ember }}>Inventory</div>
          <div style={{ color: C.parchDim, fontSize: 13, marginTop: -6 }}>Track what you have on hand. Pulling an item onto a job drops the count.</div>

          {/* low stock banner */}
          {inventory.filter((it) => it.lowAt !== "" && it.lowAt != null && (Number(it.qty) || 0) <= Number(it.lowAt)).length > 0 && (
            <Card style={{ border: `1px solid ${C.red}` }}>
              <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: C.red, fontWeight: 700, marginBottom: 6 }}>Low stock</div>
              {inventory.filter((it) => it.lowAt !== "" && it.lowAt != null && (Number(it.qty) || 0) <= Number(it.lowAt)).map((it) => (
                <div key={it.id} style={{ color: C.parch, fontSize: 14, padding: "2px 0" }}>{it.name} — {Number(it.qty) || 0} left{it.lowAt ? " (warn at " + it.lowAt + ")" : ""}</div>
              ))}
            </Card>
          )}

          {!invAdding && <Btn onClick={() => { setInvForm({ name: "", qty: "", price: "", lowAt: "", category: "" }); setInvEditId(null); setInvAdding(true); }}>+ Add item</Btn>}
          {invAdding && (
            <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>{invEditId != null ? "Edit item" : "New item"}</div>
              <div><Label>Item name</Label><Input placeholder="Kem Bond primer (gal)" value={invForm.name} onChange={(e) => setInvForm((p) => ({ ...p, name: e.target.value }))} /></div>
              <Row2>{[
                <><Label>Qty on hand</Label><Input inputMode="decimal" placeholder="0" value={invForm.qty} onChange={(e) => setInvForm((p) => ({ ...p, qty: e.target.value }))} /></>,
                <><Label>Price each ($)</Label><Input inputMode="decimal" placeholder="0.00" value={invForm.price} onChange={(e) => setInvForm((p) => ({ ...p, price: e.target.value }))} /></>,
              ]}</Row2>
              <Row2>{[
                <><Label>Warn when at / below</Label><Input inputMode="decimal" placeholder="optional" value={invForm.lowAt} onChange={(e) => setInvForm((p) => ({ ...p, lowAt: e.target.value }))} /></>,
                <><Label>Category / location</Label><Input placeholder="e.g. Trailer" value={invForm.category} onChange={(e) => setInvForm((p) => ({ ...p, category: e.target.value }))} /></>,
              ]}</Row2>
              <div style={{ display: "flex", gap: 10 }}>
                <Btn style={{ flex: 1 }} disabled={!invForm.name.trim()} onClick={() => {
                  if (invEditId != null) updInvItem(invEditId, invForm); else addInvItem(invForm);
                  setInvAdding(false); setInvEditId(null);
                }}>{invEditId != null ? "Save item" : "Add item"}</Btn>
                <Btn kind="ghost" onClick={() => { setInvAdding(false); setInvEditId(null); }}>Cancel</Btn>
              </div>
            </Card>
          )}

          {inventory.length === 0 && !invAdding && (
            <Card style={{ textAlign: "center", color: C.parchDim }}>No items yet. Add the supplies you keep on hand.</Card>
          )}
          {inventory.map((it) => {
            const low = it.lowAt !== "" && it.lowAt != null && (Number(it.qty) || 0) <= Number(it.lowAt);
            return (
              <Card key={it.id} style={low ? { border: `1px solid ${C.red}` } : {}}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, color: C.parch, fontSize: 15 }}>{it.name}</div>
                    <div style={{ color: C.parchDim, fontSize: 12.5, marginTop: 2 }}>
                      {money(Number(it.price) || 0)} each{it.category ? " · " + it.category : ""}{it.lowAt ? " · warn at " + it.lowAt : ""}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: font.display, fontSize: 20, color: low ? C.red : C.ember }}>{Number(it.qty) || 0}</div>
                    <div style={{ fontSize: 10.5, color: C.parchDim, textTransform: "uppercase", letterSpacing: 1 }}>on hand</div>
                  </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10, alignItems: "center" }}>
                  <button onClick={() => updInvItem(it.id, { qty: String((Number(it.qty) || 0) - 1) })} style={{ width: 34, height: 34, borderRadius: 8, border: `1px solid ${C.line}`, background: C.char, color: C.parch, fontSize: 20, fontWeight: 800, cursor: "pointer" }}>−</button>
                  <button onClick={() => updInvItem(it.id, { qty: String((Number(it.qty) || 0) + 1) })} style={{ width: 34, height: 34, borderRadius: 8, border: `1px solid ${C.line}`, background: C.char, color: C.parch, fontSize: 20, fontWeight: 800, cursor: "pointer" }}>+</button>
                  <Btn kind="ghost" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => { setInvForm({ name: it.name, qty: String(it.qty ?? ""), price: String(it.price ?? ""), lowAt: String(it.lowAt ?? ""), category: it.category || "" }); setInvEditId(it.id); setInvAdding(true); }}>Edit</Btn>
                  <ConfirmBtn label="Delete" confirmLabel="Tap again" style={{ padding: "7px 12px", fontSize: 13, color: C.red, borderColor: C.red }} onConfirm={() => deleteInvItem(it.id)} />
                </div>
              </Card>
            );
          })}

          {/* SAVED CUSTOM JOBS */}
          <div style={{ fontFamily: font.display, fontSize: 18, color: C.ember, marginTop: 18 }}>Saved custom jobs</div>
          <div style={{ color: C.parchDim, fontSize: 13, marginTop: -6 }}>Reusable non-tank jobs you can pick when logging a visit.</div>
          {!jobAdding && <Btn kind="dark" onClick={() => { setJobForm({ name: "", price: "" }); setJobEditId(null); setJobAdding(true); }}>+ Add a saved job</Btn>}
          {jobAdding && (
            <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontFamily: font.display, fontSize: 16, color: C.ember }}>{jobEditId != null ? "Edit job" : "New saved job"}</div>
              <Row2>{[
                <><Label>Job name</Label><Input placeholder="Pressure wash driveway" value={jobForm.name} onChange={(e) => setJobForm((p) => ({ ...p, name: e.target.value }))} /></>,
                <><Label>Price ($)</Label><Input inputMode="decimal" placeholder="0.00" value={jobForm.price} onChange={(e) => setJobForm((p) => ({ ...p, price: e.target.value }))} /></>,
              ]}</Row2>
              <div style={{ display: "flex", gap: 10 }}>
                <Btn style={{ flex: 1 }} disabled={!jobForm.name.trim()} onClick={() => {
                  if (jobEditId != null) updSavedJob(jobEditId, jobForm); else addSavedJob(jobForm);
                  setJobAdding(false); setJobEditId(null);
                }}>{jobEditId != null ? "Save" : "Add job"}</Btn>
                <Btn kind="ghost" onClick={() => { setJobAdding(false); setJobEditId(null); }}>Cancel</Btn>
              </div>
            </Card>
          )}
          {savedJobs.length === 0 && !jobAdding && (
            <Card style={{ textAlign: "center", color: C.parchDim }}>No saved jobs yet. Add jobs you do often so you can pick them fast.</Card>
          )}
          {savedJobs.map((j) => (
            <Card key={j.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <div style={{ fontWeight: 800, color: C.parch, fontSize: 15 }}>{j.name}</div>
                <div style={{ fontFamily: font.display, fontSize: 16, color: C.ember }}>{money(Number(j.price) || 0)}</div>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <Btn kind="ghost" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => { setJobForm({ name: j.name, price: String(j.price ?? "") }); setJobEditId(j.id); setJobAdding(true); }}>Edit</Btn>
                <ConfirmBtn label="Delete" confirmLabel="Tap again" style={{ padding: "7px 12px", fontSize: 13, color: C.red, borderColor: C.red }} onConfirm={() => deleteSavedJob(j.id)} />
              </div>
            </Card>
          ))}
        </>)}

        {/* PAYROLL */}
        {tab === "payroll" && can("payroll") && (<>
          <Card>
            <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember, marginBottom: 10 }}>Income by month</div>
            {monthlyMoney.length === 0 && <div style={{ color: C.parchDim, fontSize: 13 }}>No visits logged yet.</div>}
            {monthlyMoney.map(([mo, r]) => {
              const label = mo === "no-date" ? "No date" : new Date(mo + "-01T00:00:00").toLocaleString(undefined, { month: "long", year: "numeric" });
              return (
                <div key={mo} style={{ padding: "8px 0", borderTop: `1px dashed ${C.line}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: C.parch, fontWeight: 800, fontSize: 14 }}>{label}</span>
                    <span style={{ fontFamily: font.display, fontSize: 16, color: C.ember }}>{money(r.rev)}</span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4, fontSize: 12, color: C.parchDim }}>
                    <span style={{ color: C.brass }}>Isaac {money(r.isaac)}</span>
                    <span style={{ color: C.brass }}>Isaiah {money(r.isaiah)}</span>
                    <span>Mgmt {money(r.mgmt)}</span>
                    <span style={{ color: C.moss }}>Biz {money(r.biz)}</span>
                  </div>
                </div>
              );
            })}
          </Card>
          <Card>
            <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember, marginBottom: 10 }}>Pay period</div>
            <Row2>{[
              <><Label>From invoice #</Label><Input inputMode="numeric" placeholder="1000" value={from} onChange={(e) => setFrom(e.target.value)} /></>,
              <><Label>To invoice #</Label><Input inputMode="numeric" placeholder="1008" value={to} onChange={(e) => setTo(e.target.value)} /></>,
            ]}</Row2>
            {period ? (
              <div style={{ marginTop: 12 }}>
                <div style={{ color: C.parchDim, fontSize: 13, marginBottom: 8 }}>{period.count} visit{period.count === 1 ? "" : "s"} · revenue {money(period.rev)}</div>
                {[["Pay Isaac", period.isaac], ["Pay Isaiah", period.isaiah], ["Management (10%)", period.mgmt], ["Business keeps", period.biz]].map(([l, v]) => (
                  <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderTop: `1px dashed ${C.line}`, color: C.parch, fontSize: 15 }}>
                    <span>{l}</span><span style={{ fontWeight: 800, color: String(l).startsWith("Pay") ? C.ember : C.parch }}>{money(v)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ color: C.parchDim, fontSize: 13, marginTop: 10 }}>Enter an invoice range to see exactly what to pay out.</div>
            )}
          </Card>
          <Card>
            <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember, marginBottom: 10 }}>All-time</div>
            {[["Revenue", totals.rev], ["Isaac", totals.isaac], ["Isaiah", totals.isaiah], ["Management", totals.mgmt], ["Business", totals.biz]].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderTop: `1px dashed ${C.line}`, color: C.parch, fontSize: 15 }}>
                <span>{l}</span><span style={{ fontWeight: 800 }}>{money(v)}</span>
              </div>
            ))}
          </Card>
          <Card>
            <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember, marginBottom: 4 }}>Pay split settings</div>
            <div style={{ color: C.parchDim, fontSize: 12.5, marginBottom: 10 }}>Percent of each visit's price. Business keeps whatever is left.</div>
            {[["Each worker when both show up", "bothRate"], ["Worker when solo", "soloRate"], ["Management cut", "mgmtRate"]].map(([l, k]) => (
              <div key={k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "6px 0" }}>
                <span style={{ color: C.parch, fontSize: 14 }}>{l}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Input inputMode="decimal" value={Math.round(s[k] * 1000) / 10} onChange={(e) => { const v = parseFloat(e.target.value); if (!isNaN(v)) setRate(k, v / 100); }} style={{ width: 74, textAlign: "right" }} />
                  <span style={{ color: C.parchDim }}>%</span>
                </div>
              </div>
            ))}
          </Card>
          <Card>
            <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember, marginBottom: 4 }}>Price list</div>
            <div style={{ color: C.parchDim, fontSize: 12.5, marginBottom: 10 }}>From your rate sheet. Visits price themselves from tank size + work done. Under-500 gal is the small-tank rate; 500 and up moves to the next tier.</div>
            {[
              ["Wash + Light Prep — under 500 gal", "wash1"],
              ["Wash + Light Prep — 500 to 1250 gal", "wash2"],
              ["Wash + Light Prep — 1251 to 2500 gal", "wash3"],
              ["Wash + Light Prep — over 2500 gal", "wash4"],
              ["Painting — under 500 gal", "paint1"],
              ["Painting — 500 to 1250 gal", "paint2"],
              ["Painting — 1251 to 2500 gal", "paint3"],
              ["Painting — over 2500 gal (per hour)", "paintHr"],
              ["Heavy Prep (per hour + materials)", "heavyHr"],
              ["Sticker", "sticker"],
            ].map(([l, k]) => (
              <div key={k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "5px 0" }}>
                <span style={{ color: C.parch, fontSize: 13.5 }}>{l}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: C.parchDim }}>$</span>
                  <Input inputMode="decimal" value={P[k]} onChange={(e) => { const val = parseFloat(e.target.value); if (!isNaN(val)) setPrice(k, val); }} style={{ width: 74, textAlign: "right" }} />
                </div>
              </div>
            ))}
          </Card>
          <Card>
            <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember, marginBottom: 4 }}>Specialty work & pricing</div>
            <div style={{ color: C.parchDim, fontSize: 12.5, marginBottom: 10 }}>One-off or unusual jobs with their own flat price. Add one here and it shows up as a pickable option in "Work done this visit" — its price is added to the auto total.</div>
            {!specAdding && <Btn kind="dark" onClick={() => { setSpecForm({ name: "", price: "" }); setSpecEditId(null); setSpecAdding(true); }}>+ Add specialty work</Btn>}
            {specAdding && (
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 10 }}>
                <Row2>{[
                  <><Label>Job name</Label><Input placeholder="Tank relocation" value={specForm.name} onChange={(e) => setSpecForm((p) => ({ ...p, name: e.target.value }))} /></>,
                  <><Label>Price ($)</Label><Input inputMode="decimal" placeholder="0.00" value={specForm.price} onChange={(e) => setSpecForm((p) => ({ ...p, price: e.target.value }))} /></>,
                ]}</Row2>
                <div style={{ display: "flex", gap: 10 }}>
                  <Btn style={{ flex: 1 }} disabled={!specForm.name.trim()} onClick={() => {
                    if (specEditId != null) updSpecialtyWork(specEditId, specForm); else addSpecialtyWork(specForm);
                    setSpecAdding(false); setSpecEditId(null);
                  }}>{specEditId != null ? "Save" : "Add"}</Btn>
                  <Btn kind="ghost" onClick={() => { setSpecAdding(false); setSpecEditId(null); }}>Cancel</Btn>
                </div>
              </div>
            )}
            {specialtyWork.length === 0 && !specAdding && (
              <div style={{ color: C.parchDim, fontSize: 13, marginTop: 10 }}>No specialty work yet.</div>
            )}
            {specialtyWork.map((j) => (
              <div key={j.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "8px 0", borderTop: `1px dashed ${C.line}` }}>
                <div style={{ fontWeight: 800, color: C.parch, fontSize: 14 }}>{j.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: font.display, fontSize: 15, color: C.ember }}>{money(Number(j.price) || 0)}</span>
                  <Btn kind="ghost" style={{ padding: "6px 10px", fontSize: 12 }} onClick={() => { setSpecForm({ name: j.name, price: String(j.price ?? "") }); setSpecEditId(j.id); setSpecAdding(true); }}>Edit</Btn>
                  <ConfirmBtn label="Delete" confirmLabel="Tap again" style={{ padding: "6px 10px", fontSize: 12, color: C.red, borderColor: C.red }} onConfirm={() => deleteSpecialtyWork(j.id)} />
                </div>
              </div>
            ))}
          </Card>
        </>)}
      </div>

      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 50,
          display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
        }}>
          <img src={lightbox} alt="visit photo" style={{ maxWidth: "100%", maxHeight: "100%", borderRadius: 8 }} />
          <button onClick={() => setLightbox(null)} style={{
            position: "absolute", top: 16, right: 16, width: 40, height: 40, borderRadius: 99,
            background: C.bark2, color: C.parch, border: `1px solid ${C.line}`, cursor: "pointer", fontSize: 20, fontWeight: 800,
          }}>×</button>
        </div>
      )}

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#171209", borderTop: `1px solid ${C.line}`, display: "flex", overflowX: "auto", padding: "6px 4px calc(6px + env(safe-area-inset-bottom))", WebkitOverflowScrolling: "touch" }}>
        {[["home", "Home"], ...(can("sites") ? [["sites", "Sites"]] : []), ...(can("calendar") ? [["calendar", "Cal"]] : []), ...(can("invoices") ? [["invoices", "Invoices"]] : []), ...(can("inventory") ? [["inventory", "Stock"]] : []), ...(can("reports") ? [["reports", "Reports"]] : []), ...(can("payroll") ? [["payroll", "Payroll"]] : []), ["help", "Help"], ...(isAdmin ? [["users", "Users"]] : [])].map(([id, lab]) => (
          <button key={id} onClick={() => { setTab(id); setOpenInvoice(null); setOpenReport(null); if (id !== "sites") { setOpenSite(null); setAddingVisit(false); setEditingVisit(null); setEditingSite(false); } }}
            style={{
              flex: "0 0 auto", minWidth: 64, background: "none", border: "none", cursor: "pointer", padding: "8px 10px",
              fontFamily: tab === id ? font.display : font.body, fontWeight: tab === id ? 400 : 700,
              fontSize: 12.5, color: tab === id ? C.ember : C.parchDim, letterSpacing: 0.3, whiteSpace: "nowrap",
              borderTop: tab === id ? `2px solid ${C.ember}` : "2px solid transparent",
            }}>{lab}</button>
        ))}
      </div>
    </div>
  );
}

// ---------- auth system ----------
const AUTH_KEY = "meekersmayhem-auth";
const SESSION_KEY = "meekersmayhem-session";
const LOCK_MS = 30 * 60 * 1000; // 30 minutes
const MAX_TRIES = 5;

const PBKDF2_ITERS = 100000;

// legacy fast hash (kept only to verify old accounts, then upgrade them)
async function legacyHash(username, password) {
  const bytes = new TextEncoder().encode("mm:" + username.trim().toLowerCase() + ":" + password);
  const h = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(h)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function randSaltHex() {
  const a = new Uint8Array(16);
  crypto.getRandomValues(a);
  return Array.from(a).map((b) => b.toString(16).padStart(2, "0")).join("");
}

// slow, salted PBKDF2 hash. Returns a self-describing string: "pbkdf2$<iters>$<saltHex>$<hashHex>"
async function hashPass(username, password, saltHex) {
  const salt = saltHex || randSaltHex();
  const saltBytes = new Uint8Array(salt.match(/.{2}/g).map((h) => parseInt(h, 16)));
  const keyMaterial = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: saltBytes, iterations: PBKDF2_ITERS, hash: "SHA-256" }, keyMaterial, 256);
  const hashHex = Array.from(new Uint8Array(bits)).map((b) => b.toString(16).padStart(2, "0")).join("");
  return `pbkdf2$${PBKDF2_ITERS}$${salt}$${hashHex}`;
}

// verify a password against a stored hash, handling both new pbkdf2 format and legacy sha-256.
// returns { ok, needsUpgrade }
async function verifyPass(username, password, stored) {
  if (typeof stored === "string" && stored.startsWith("pbkdf2$")) {
    const [, , salt] = stored.split("$");
    const recomputed = await hashPass(username, password, salt);
    return { ok: recomputed === stored, needsUpgrade: false };
  }
  // legacy path
  const legacy = await legacyHash(username, password);
  return { ok: legacy === stored, needsUpgrade: true };
}

function AuthShell({ children }) {
  return (
    <div style={{ minHeight: "100vh", background: `radial-gradient(1200px 500px at 50% -100px, #2C2214, ${C.char})`, fontFamily: font.body, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Barlow:wght@400;600;800&display=swap');`}</style>
      <img src={LOGO} alt="Meeker Mayhem logo" style={{ width: 120, height: 120, borderRadius: 16, border: `3px solid ${C.emberDeep}`, objectFit: "cover", marginBottom: 14 }} />
      <div style={{ fontFamily: font.display, fontSize: 26, color: C.parch }}>MEEKER<span style={{ color: C.ember }}> MAYHEM</span></div>
      <div style={{ fontSize: 11, letterSpacing: 2.4, color: C.brass, fontWeight: 700, margin: "4px 0 20px" }}>FAITH · FAMILY · FREEDOM</div>
      <div style={{ width: "100%", maxWidth: 400, display: "flex", flexDirection: "column", gap: 12 }}>{children}</div>
    </div>
  );
}

export default function AuthRoot() {
  const [auth, setAuth] = useState(null);        // {users, nextUserId}
  const [sessionId, setSessionId] = useState(undefined); // undefined = loading
  const [uName, setUName] = useState(""); const [uPass, setUPass] = useState("");
  const [msg, setMsg] = useState("");
  const [suName, setSuName] = useState(""); const [suPass, setSuPass] = useState(""); const [suPass2, setSuPass2] = useState("");
  const [fpNew, setFpNew] = useState(""); const [fpNew2, setFpNew2] = useState("");
  const [busy, setBusy] = useState(false);
  const authLoaded = useRef(false);

  useEffect(() => {
    (async () => {
      let a = { users: [], nextUserId: 1 };
      try {
        const r = await window.storage.get(AUTH_KEY, true);
        if (r) a = { users: [], nextUserId: 1, ...JSON.parse(r.value) };
      } catch { /* first run */ }
      let sid = null;
      try {
        const r = await window.storage.get(SESSION_KEY, false);
        if (r) sid = Number(r.value);
      } catch { /* no session */ }
      setAuth(a); setSessionId(sid);
      authLoaded.current = true;
    })();
  }, []);

  const persistAuth = async (next) => {
    setAuth(next);
    try { await window.storage.set(AUTH_KEY, JSON.stringify(next), true); } catch { /* retried next change */ }
  };
  const setSession = async (id) => {
    setSessionId(id);
    try {
      if (id == null) { try { await window.storage.delete(SESSION_KEY, false); } catch {} }
      else await window.storage.set(SESSION_KEY, String(id), false);
    } catch { }
  };

  const doSetup = async () => {
    if (!suName.trim() || !suPass) return setMsg("Pick a username and password.");
    if (suPass !== suPass2) return setMsg("Passwords don't match.");
    setBusy(true);
    const passHash = await hashPass(suName, suPass);
    const owner = { id: 1, username: suName.trim(), passHash, role: "admin", approved: true, perms: { sites: true, calendar: true, invoices: true, reports: true, payroll: true, inventory: true }, failed: 0, lockUntil: 0, mustChange: false };
    await persistAuth({ users: [owner], nextUserId: 2 });
    await setSession(1);
    setBusy(false); setMsg("");
  };

  const doLogin = async () => {
    setMsg("");
    const a = structuredClone(auth);
    const u = a.users.find((x) => x.username.toLowerCase() === uName.trim().toLowerCase());
    if (!u) return setMsg("No account with that username. Ask the admin to set you up.");
    if (u.lockUntil && Date.now() < u.lockUntil) {
      const mins = Math.ceil((u.lockUntil - Date.now()) / 60000);
      return setMsg("Too many wrong tries — locked. Try again in " + mins + " min, or ask the admin to unlock you.");
    }
    setBusy(true);
    const { ok, needsUpgrade } = await verifyPass(u.username, uPass, u.passHash);
    if (!ok) {
      u.failed = (u.failed || 0) + 1;
      if (u.failed >= MAX_TRIES) {
        u.failed = 0; u.lockUntil = Date.now() + LOCK_MS;
        await persistAuth(a); setBusy(false);
        return setMsg("5 wrong tries — this account is locked for 30 minutes.");
      }
      await persistAuth(a); setBusy(false);
      return setMsg("Wrong password (" + u.failed + " of " + MAX_TRIES + " tries).");
    }
    u.failed = 0; u.lockUntil = 0;
    if (needsUpgrade) { u.passHash = await hashPass(u.username, uPass); } // silently upgrade legacy hash
    await persistAuth(a);
    await setSession(u.id);
    setUPass(""); setBusy(false);
  };

  // ---- admin / account api ----
  const authApi = {
    addUser: async (name, tempPass, role, perms, approved) => {
      const nm = name.trim();
      if (!nm || !tempPass) return "Username and temp password required.";
      if (auth.users.some((x) => x.username.toLowerCase() === nm.toLowerCase())) return "That username is taken.";
      const passHash = await hashPass(nm, tempPass);
      const a = structuredClone(auth);
      a.users.push({ id: a.nextUserId, username: nm, passHash, role, approved: !!approved, perms: role === "admin" ? { sites: true, calendar: true, invoices: true, reports: true, payroll: true, inventory: true } : { ...perms }, failed: 0, lockUntil: 0, mustChange: true });
      a.nextUserId++;
      await persistAuth(a);
      return null;
    },
    setApproved: async (id, val) => { const a = structuredClone(auth); const u = a.users.find((x) => x.id === id); if (u) u.approved = val; await persistAuth(a); },
    setRole: async (id, role) => { const a = structuredClone(auth); const u = a.users.find((x) => x.id === id); if (u) { u.role = role; if (role === "admin") u.perms = { sites: true, calendar: true, invoices: true, reports: true, payroll: true, inventory: true }; } await persistAuth(a); },
    setPerm: async (id, key, val) => { const a = structuredClone(auth); const u = a.users.find((x) => x.id === id); if (u) u.perms = { ...(u.perms || {}), [key]: val }; await persistAuth(a); },
    resetPassword: async (id, newPass) => { const a = structuredClone(auth); const u = a.users.find((x) => x.id === id); if (u) { u.passHash = await hashPass(u.username, newPass); u.mustChange = true; u.failed = 0; u.lockUntil = 0; } await persistAuth(a); },
    unlock: async (id) => { const a = structuredClone(auth); const u = a.users.find((x) => x.id === id); if (u) { u.failed = 0; u.lockUntil = 0; } await persistAuth(a); },
    removeUser: async (id) => { const a = structuredClone(auth); a.users = a.users.filter((x) => x.id !== id); await persistAuth(a); },
    changeOwnPassword: async (id, cur, next) => {
      const u = auth.users.find((x) => x.id === id);
      if (!u) return "Account not found.";
      if (!next || next.length < 4) return "New password must be at least 4 characters.";
      const { ok } = await verifyPass(u.username, cur, u.passHash);
      if (!ok) return "Current password is wrong.";
      const a = structuredClone(auth);
      const uu = a.users.find((x) => x.id === id);
      uu.passHash = await hashPass(uu.username, next);
      uu.mustChange = false;
      await persistAuth(a);
      return null;
    },
  };

  // ---- render ----
  if (auth === null || sessionId === undefined) {
    return <AuthShell><div style={{ color: C.parchDim, textAlign: "center" }}>Loading…</div></AuthShell>;
  }

  // first run: create the owner/admin account
  if (auth.users.length === 0) {
    return (
      <AuthShell>
        <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>Set up the owner account</div>
          <div style={{ color: C.parchDim, fontSize: 13 }}>This first account is the admin — it controls who else gets in.</div>
          <div><Label>Username</Label><Input placeholder="isaac" value={suName} onChange={(e) => setSuName(e.target.value)} /></div>
          <div><Label>Password</Label><Input type="password" value={suPass} onChange={(e) => setSuPass(e.target.value)} /></div>
          <div><Label>Confirm password</Label><Input type="password" value={suPass2} onChange={(e) => setSuPass2(e.target.value)} /></div>
          {msg && <div style={{ color: C.red, fontSize: 13 }}>{msg}</div>}
          <Btn onClick={doSetup} disabled={busy}>Create owner account</Btn>
        </Card>
      </AuthShell>
    );
  }

  const me = sessionId != null ? auth.users.find((x) => x.id === sessionId) : null;

  // login screen
  if (!me) {
    return (
      <AuthShell>
        <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>Sign in</div>
          <div><Label>Username</Label><Input value={uName} onChange={(e) => setUName(e.target.value)} autoCapitalize="none" /></div>
          <div><Label>Password</Label><Input type="password" value={uPass} onChange={(e) => setUPass(e.target.value)} onKeyDown={(e) => e.key === "Enter" && doLogin()} /></div>
          {msg && <div style={{ color: C.red, fontSize: 13 }}>{msg}</div>}
          <Btn onClick={doLogin} disabled={busy}>Sign in</Btn>
          <div style={{ color: C.parchDim, fontSize: 12, textAlign: "center" }}>No account? The admin has to make one for you.</div>
        </Card>
      </AuthShell>
    );
  }

  // waiting on admin approval
  if (!me.approved) {
    return (
      <AuthShell>
        <Card style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>Waiting on approval</div>
          <div style={{ color: C.parchDim, fontSize: 14 }}>Hey {me.username} — your account exists but the admin hasn't approved it yet. Check back once they flip the switch.</div>
          <Btn kind="ghost" onClick={() => setSession(null)}>Log out</Btn>
        </Card>
      </AuthShell>
    );
  }

  // forced password change after a reset / first login
  if (me.mustChange) {
    return (
      <AuthShell>
        <Card style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: font.display, fontSize: 17, color: C.ember }}>Set your own password</div>
          <div style={{ color: C.parchDim, fontSize: 13 }}>You're on a temp password. Pick your own before going in.</div>
          <div><Label>New password</Label><Input type="password" value={fpNew} onChange={(e) => setFpNew(e.target.value)} /></div>
          <div><Label>Confirm</Label><Input type="password" value={fpNew2} onChange={(e) => setFpNew2(e.target.value)} /></div>
          {msg && <div style={{ color: C.red, fontSize: 13 }}>{msg}</div>}
          <Btn disabled={busy} onClick={async () => {
            if (!fpNew || fpNew.length < 4) return setMsg("At least 4 characters.");
            if (fpNew !== fpNew2) return setMsg("Passwords don't match.");
            setBusy(true);
            const a = structuredClone(auth);
            const u = a.users.find((x) => x.id === me.id);
            u.passHash = await hashPass(u.username, fpNew);
            u.mustChange = false;
            await persistAuth(a);
            setFpNew(""); setFpNew2(""); setMsg(""); setBusy(false);
          }}>Save & enter</Btn>
          <Btn kind="ghost" onClick={() => setSession(null)}>Log out</Btn>
        </Card>
      </AuthShell>
    );
  }

  return <MainApp user={me} onLogout={() => setSession(null)} authState={auth} authApi={authApi} />;
}
