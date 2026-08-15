// Generalized port of the old app's tier()/suggestPrice()/splitVisit() (Meekers Mayhem App.jsx:21,87-136).
// Instead of hardcoded work types, price is computed per ServiceType row from the DB.

export function priceServiceType(serviceType, { hours = 0, size = 0 } = {}) {
  if (serviceType.pricingMode === "hourly") {
    return (Number(serviceType.unitPrice) || 0) * (Number(hours) || 0);
  }
  if (serviceType.pricingMode === "tiered") {
    const rule = Array.isArray(serviceType.tierRule) ? serviceType.tierRule : [];
    const sorted = [...rule].sort((a, b) => (a.maxSize ?? Infinity) - (b.maxSize ?? Infinity));
    const hit = sorted.find((t) => t.maxSize == null || Number(size) <= Number(t.maxSize));
    return Number((hit || sorted[sorted.length - 1])?.price) || 0;
  }
  return Number(serviceType.unitPrice) || 0; // "flat"
}

// suggest a job's total price from the service types performed + optional hours/asset size
export function suggestJobPrice(serviceTypes, { hours = 0, size = 0 } = {}) {
  let total = 0;
  const parts = [];
  for (const st of serviceTypes) {
    const val = priceServiceType(st, { hours, size });
    total += val;
    parts.push({ name: st.name, amount: val });
  }
  return { total, parts };
}

// Split a job's price across assigned workers + management, generalized to N workers
// (old app: exactly Isaac/Isaiah with a "Both/solo" toggle; here any number of workers can be assigned).
export function splitPay(price, workerIds, settings) {
  const p = Number(price) || 0;
  const n = (workerIds || []).length;
  const mgmt = p * settings.mgmtRate;
  if (n === 0) return { perWorker: {}, mgmt, business: p - mgmt };
  const workerShareTotal = n === 1 ? p * settings.soloRate : p * settings.bothRate;
  const each = workerShareTotal / n;
  const perWorker = {};
  for (const id of workerIds) perWorker[id] = (perWorker[id] || 0) + each;
  return { perWorker, mgmt, business: p - workerShareTotal - mgmt };
}

// hourly pay owed to a worker for a job, independent of the price split above
export function hourlyPay(worker, hours) {
  return (Number(worker.hourlyRate) || 0) * (Number(hours) || 0);
}
