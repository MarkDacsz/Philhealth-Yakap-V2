export function formatPin(value) {
  const digits = String(value || "").replace(/\D/g, "").slice(0, 12);
  return digits;
}

export function displayValue(value, fallback = "Not available") {
  if (value === undefined || value === null || value === "") return fallback;
  return value;
}

export function fullName({ first, middle, last, ext }) {
  return [first, middle, last, ext].filter(Boolean).join(" ").replace(/\s+/g, " ").trim() || "—";
}

export function statusTone(status) {
  const s = String(status || "").toUpperCase();
  if (["VERIFIED", "ASSIGNED", "Y", "ACTIVE", "1", "SUCCESS"].includes(s)) return "green";
  if (["FAILED", "CANCELLED", "2", "ERROR", "DECEASED"].includes(s)) return "red";
  if (["TRANSFERRED", "3"].includes(s)) return "amber";
  if (["UNVERIFIED", "NOT_ASSIGNED", "N", "PENDING"].includes(s)) return "slate";
  return "blue";
}

export function assignmentStatusLabel(code) {
  const map = { "1": "Active", "2": "Cancelled", "3": "Transferred" };
  return map[String(code)] || String(code || "Unknown");
}
