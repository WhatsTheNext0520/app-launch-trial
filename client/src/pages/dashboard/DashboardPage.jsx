import React, { useEffect, useState, useCallback } from "react";
import GridLayout, { WidthProvider } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { api } from "../../lib/api.js";
import { useAuth } from "../../lib/auth.jsx";
import { Btn, Select, Input, ConfirmBtn } from "../../components/ui.jsx";
import { C, font } from "../../theme.js";
import WidgetPalette from "./WidgetPalette.jsx";
import StatWidget from "./widgets/StatWidget.jsx";
import ChartWidget from "./widgets/ChartWidget.jsx";
import ListWidget from "./widgets/ListWidget.jsx";

const GridLayoutWP = WidthProvider(GridLayout);
const WIDGET_COMPONENTS = { stat: StatWidget, chart: ChartWidget, list: ListWidget };

export default function DashboardPage() {
  const { isAdmin } = useAuth();
  const [dashboards, setDashboards] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [showPalette, setShowPalette] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async (keepSelection = true) => {
    let list = await api.get("/dashboards");
    if (list.length === 0) {
      const created = await api.post("/dashboards", { name: "My dashboard" });
      list = [created];
    }
    setDashboards(list);
    if (!keepSelection || !list.find((d) => d.id === selectedId)) {
      setSelectedId(list[0].id);
    }
  }, [selectedId]);

  useEffect(() => { load(false).catch((e) => setError(e.message)); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const dashboard = dashboards.find((d) => d.id === selectedId);

  const addWidget = (payload) => {
    if (!dashboard) return;
    const bottom = dashboard.widgets.reduce((m, w) => Math.max(m, w.y + w.h), 0);
    const size = payload.type === "stat" ? { w: 3, h: 3 } : { w: 6, h: 4 };
    api.post(`/dashboards/${dashboard.id}/widgets`, { ...payload, x: 0, y: bottom, ...size })
      .then(() => { setShowPalette(false); load(); })
      .catch((e) => setError(e.message));
  };

  const removeWidget = (widgetId) => {
    api.del(`/dashboards/widgets/${widgetId}`).then(() => load()).catch((e) => setError(e.message));
  };

  const onLayoutChange = (layout) => {
    if (!dashboard || !editMode) return;
    const widgets = layout.map((l) => ({ id: l.i, x: l.x, y: l.y, w: l.w, h: l.h }));
    api.patch(`/dashboards/${dashboard.id}/layout`, { widgets }).then(() => load()).catch((e) => setError(e.message));
  };

  const createDashboard = () => {
    const name = prompt("Dashboard name?");
    if (!name) return;
    api.post("/dashboards", { name })
      .then((created) => { setDashboards((d) => [...d, created]); setSelectedId(created.id); })
      .catch((e) => setError(e.message));
  };

  const duplicateDashboard = () => {
    api.post(`/dashboards/${dashboard.id}/duplicate`)
      .then((created) => { setDashboards((d) => [...d, created]); setSelectedId(created.id); })
      .catch((e) => setError(e.message));
  };

  const deleteDashboard = () => {
    api.del(`/dashboards/${dashboard.id}`)
      .then(() => { setEditMode(false); load(false); })
      .catch((e) => setError(e.message));
  };

  const saveRename = () => {
    api.patch(`/dashboards/${dashboard.id}`, { name: renameValue })
      .then((updated) => { setDashboards((ds) => ds.map((d) => (d.id === updated.id ? { ...d, name: updated.name } : d))); setRenaming(false); })
      .catch((e) => setError(e.message));
  };

  if (error && !dashboard) return <div style={{ color: C.red }}>{error}</div>;
  if (!dashboard) return <div style={{ color: C.parchDim }}>Loading…</div>;

  const layout = dashboard.widgets.map((w) => ({ i: w.id, x: w.x, y: w.y, w: w.w, h: w.h }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {error && <div style={{ color: C.red, fontSize: 13 }}>{error}</div>}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontFamily: font.display, fontSize: 24, color: C.ember }}>Dashboard</div>
          {renaming ? (
            <div style={{ display: "flex", gap: 6 }}>
              <Input value={renameValue} onChange={(e) => setRenameValue(e.target.value)} style={{ width: 180 }} autoFocus />
              <Btn kind="dark" style={{ padding: "8px 10px", fontSize: 12 }} onClick={saveRename}>Save</Btn>
            </div>
          ) : (
            <Select value={selectedId} onChange={(e) => { setSelectedId(e.target.value); setEditMode(false); }} style={{ width: 200 }}
              options={dashboards.map((d) => ({ value: d.id, label: d.name }))} />
          )}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Btn kind="ghost" style={{ fontSize: 12, padding: "8px 12px" }} onClick={createDashboard}>+ New view</Btn>
          <Btn kind="ghost" style={{ fontSize: 12, padding: "8px 12px" }} onClick={duplicateDashboard}>Duplicate</Btn>
          <Btn kind="ghost" style={{ fontSize: 12, padding: "8px 12px" }} onClick={() => { setRenaming(true); setRenameValue(dashboard.name); }}>Rename</Btn>
          {dashboards.length > 1 && <ConfirmBtn label="Delete view" style={{ fontSize: 12, padding: "8px 12px" }} onConfirm={deleteDashboard} />}
          <Btn kind={editMode ? "ember" : "dark"} style={{ fontSize: 12, padding: "8px 12px" }} onClick={() => setEditMode((e) => !e)}>{editMode ? "Done editing" : "Edit layout"}</Btn>
        </div>
      </div>

      {editMode && !showPalette && <Btn onClick={() => setShowPalette(true)} style={{ alignSelf: "flex-start" }}>+ Add widget</Btn>}
      {editMode && showPalette && <WidgetPalette onAdd={addWidget} onClose={() => setShowPalette(false)} />}

      {dashboard.widgets.length === 0 ? (
        <div style={{ color: C.parchDim }}>No widgets yet — {editMode ? "click \"Add widget\" above." : "click \"Edit layout\" to add some."}</div>
      ) : (
        <GridLayoutWP
          className="layout"
          layout={layout}
          cols={12}
          rowHeight={54}
          margin={[12, 12]}
          isDraggable={editMode}
          isResizable={editMode}
          onDragStop={onLayoutChange}
          onResizeStop={onLayoutChange}
          draggableCancel=".no-drag"
        >
          {dashboard.widgets.map((w) => {
            const Comp = WIDGET_COMPONENTS[w.type] || StatWidget;
            return (
              <div key={w.id} style={{ background: C.bark, border: `1px solid ${C.line}`, borderRadius: 10, padding: 14, overflow: "hidden", cursor: editMode ? "move" : "default", position: "relative" }}>
                {editMode && (
                  <button className="no-drag" onClick={() => removeWidget(w.id)} style={{
                    position: "absolute", top: 6, right: 6, background: C.bark2, border: `1px solid ${C.line}`, color: C.red,
                    borderRadius: 999, width: 22, height: 22, cursor: "pointer", fontWeight: 800, lineHeight: 1, zIndex: 2,
                  }}>×</button>
                )}
                <Comp widget={w} />
              </div>
            );
          })}
        </GridLayoutWP>
      )}
    </div>
  );
}
