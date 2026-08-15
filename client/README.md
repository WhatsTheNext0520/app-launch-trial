# ServiceHub

React + Vite frontend for the ServiceHub app — a generic service-business
platform (clients, service catalog with renewing services, jobs, invoices,
inventory, payroll) with fully customizable dashboards.

## Run

```
npm install
npm run dev   # http://localhost:5174, proxies /api to the server on :4000
```

Start the `server/` app first (see its README) — the client needs it.

## Dashboard builder

- **Dashboard** page: switch between saved views, create new ones,
  duplicate, rename, delete.
- "Edit layout" enables adding/removing widgets and free drag-and-drop /
  resize of the grid (persisted per dashboard).
- Widgets are metric-driven: pick a metric (revenue, outstanding balance,
  renewals due, revenue by worker, etc.) and it renders as a stat card,
  chart, or list depending on the metric's shape.
