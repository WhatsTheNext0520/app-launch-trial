// Visual language ported from the Meekers Mayhem app (App.jsx:5-14), kept business-agnostic.
export const C = {
  char: "#1E1710", bark: "#33281B", bark2: "#42331F",
  parch: "#F0E7D2", parchDim: "#C9BBA0",
  ember: "#E07B1F", emberDeep: "#B35C10",
  brass: "#B08D57", moss: "#6B7B4F", red: "#C24B3A", line: "#4A3A24",
};
export const font = {
  display: "'Alfa Slab One', 'Rockwell', serif",
  body: "'Barlow', -apple-system, 'Segoe UI', sans-serif",
};

export const money = (n) =>
  "$" + (Math.round((Number(n || 0) + Number.EPSILON) * 100) / 100).toLocaleString(undefined, {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  });
