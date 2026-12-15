// projects/trainlab/src/app/core/money.ts
var formatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
function formatEuro(cents) {
  return formatter.format((Number.isFinite(cents) ? cents : 0) / 100);
}
function parseEuroToCents(raw) {
  const cleaned = raw.trim().replace(/\s|€/g, "").replace(",", ".");
  if (!cleaned) return null;
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0) return null;
  return Math.round(value * 100);
}
function centsToInput(cents) {
  return (cents / 100).toFixed(2).replace(".", ",");
}

export {
  formatEuro,
  parseEuroToCents,
  centsToInput
};
