// Generalized port of the old app's CPEP renewal tracking (App.jsx:1259-1274) — any renewable
// ServiceType, not just one hardcoded field.

export function addMonths(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + Number(months || 0));
  return d;
}

export function dueStatus(nextDueDate) {
  if (!nextDueDate) return "none";
  const now = new Date();
  const in30 = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  const due = new Date(nextDueDate);
  if (due < now) return "overdue";
  if (due <= in30) return "soon";
  return "ok";
}
