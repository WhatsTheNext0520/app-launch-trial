import React, { useState, useEffect } from "react";
import { C, font } from "../theme.js";

// UI kit ported from the Meekers Mayhem app (App.jsx:165-237), generalized for reuse.
export const Card = ({ children, style, onClick }) => (
  <div onClick={onClick} style={{ background: C.bark, border: `1px solid ${C.line}`, borderRadius: 10, padding: 14, ...style }}>{children}</div>
);

export const Label = ({ children }) => (
  <div style={{ fontSize: 11, letterSpacing: 1.2, textTransform: "uppercase", color: C.brass, fontWeight: 700, marginBottom: 4 }}>{children}</div>
);

export const Input = (props) => (
  <input {...props} style={{
    width: "100%", boxSizing: "border-box", background: C.char, color: C.parch,
    border: `1px solid ${C.line}`, borderRadius: 8, padding: "10px 12px",
    fontSize: 15, fontFamily: font.body, outline: "none", ...props.style,
  }} />
);

export const TextArea = (props) => (
  <textarea {...props} rows={props.rows || 3} style={{
    width: "100%", boxSizing: "border-box", background: C.char, color: C.parch,
    border: `1px solid ${C.line}`, borderRadius: 8, padding: "10px 12px",
    fontSize: 15, fontFamily: font.body, outline: "none", resize: "vertical", ...props.style,
  }} />
);

export const Select = ({ options, ...props }) => (
  <select {...props} style={{
    width: "100%", boxSizing: "border-box", background: C.char, color: C.parch,
    border: `1px solid ${C.line}`, borderRadius: 8, padding: "10px 12px",
    fontSize: 15, fontFamily: font.body, outline: "none", ...props.style,
  }}>
    {options.map((o) => (typeof o === "string" ? <option key={o} value={o}>{o === "" ? "—" : o}</option> : <option key={o.value} value={o.value}>{o.label}</option>))}
  </select>
);

export const Btn = ({ children, kind = "ember", style, ...rest }) => (
  <button {...rest} style={{
    background: kind === "ember" ? C.ember : kind === "ghost" ? "transparent" : C.bark2,
    color: kind === "ember" ? "#201406" : C.parch,
    border: kind === "ghost" ? `1px solid ${C.line}` : "none",
    borderRadius: 8, padding: "10px 16px", fontWeight: 800, fontSize: 14,
    fontFamily: font.body, letterSpacing: 0.4, cursor: "pointer",
    opacity: rest.disabled ? 0.5 : 1, ...style,
  }}>{children}</button>
);

export function ConfirmBtn({ label, children, confirmLabel = "Tap again to confirm", onConfirm, style, kind = "ghost" }) {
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

export const Pill = ({ children, color = C.brass }) => (
  <span style={{ border: `1px solid ${color}`, color, borderRadius: 999, padding: "2px 10px", fontSize: 11, fontWeight: 700, letterSpacing: 0.6, textTransform: "uppercase", whiteSpace: "nowrap" }}>{children}</span>
);

export const Stat = ({ label, value, accent }) => (
  <div style={{ flex: "1 1 40%", background: C.bark, border: `1px solid ${C.line}`, borderRadius: 10, padding: "12px 14px", minWidth: 130 }}>
    <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: C.parchDim, fontWeight: 700 }}>{label}</div>
    <div style={{ fontFamily: font.display, fontSize: 22, color: accent || C.parch, marginTop: 4 }}>{value}</div>
  </div>
);

export const Toggle = ({ value, onChange, options }) => (
  <div style={{ display: "flex", gap: 8 }}>
    {options.map((o) => {
      const v = typeof o === "string" ? o : o.value;
      const l = typeof o === "string" ? o : o.label;
      return (
        <button key={v} onClick={() => onChange(v)} style={{
          flex: 1, padding: "10px 0", borderRadius: 8, fontWeight: 800, fontSize: 14, fontFamily: font.body, cursor: "pointer",
          background: value === v ? C.ember : C.char, color: value === v ? "#201406" : C.parchDim,
          border: `1px solid ${value === v ? C.ember : C.line}`,
        }}>{l}</button>
      );
    })}
  </div>
);

export function Section({ title, open, onToggle, children, badge }) {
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

export const Row2 = ({ children }) => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{children.map((c, i) => <div key={i} style={{ flex: 1, minWidth: 140 }}>{c}</div>)}</div>;

export function MultiPicker({ value, onChange, options, placeholder = "Pick…" }) {
  const chosen = value || [];
  const [pick, setPick] = useState("");
  const available = options.filter((o) => !chosen.includes(o.value));
  const add = (v) => { if (v && !chosen.includes(v)) onChange([...chosen, v]); };
  const remove = (v) => onChange(chosen.filter((x) => x !== v));
  return (
    <div>
      <div style={{ display: "flex", gap: 8 }}>
        <select value={pick} onChange={(e) => setPick(e.target.value)} style={{
          flex: 1, background: C.char, color: C.parch, border: `1px solid ${C.line}`, borderRadius: 8,
          padding: "9px 10px", fontSize: 15, fontFamily: font.body,
        }}>
          <option value="">{placeholder}</option>
          {available.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <Btn kind="dark" style={{ padding: "9px 12px", fontSize: 13 }} disabled={!pick} onClick={() => { add(pick); setPick(""); }}>Add</Btn>
      </div>
      {chosen.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
          {chosen.map((v) => {
            const opt = options.find((o) => o.value === v);
            return (
              <span key={v} style={{
                display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 12px", borderRadius: 999,
                fontWeight: 700, fontSize: 13.5, fontFamily: font.body, background: C.ember, color: "#201406", border: `1px solid ${C.ember}`,
              }}>
                {opt?.label || v}
                <button onClick={() => remove(v)} style={{ background: "none", border: "none", color: "#201406", cursor: "pointer", fontWeight: 900, fontSize: 15, lineHeight: 1, padding: 0 }}>×</button>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
