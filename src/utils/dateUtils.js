export function todayIso() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function currentYear() {
  return String(new Date().getFullYear());
}

export function isoToMmDdYyyy(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "";
  const [y, m, d] = iso.split("-");
  return `${m}/${d}/${y}`;
}

export function mmDdYyyyToIso(mdy) {
  if (!mdy || !/^\d{2}\/\d{2}\/\d{4}$/.test(mdy)) return "";
  const [m, d, y] = mdy.split("/");
  return `${y}-${m}-${d}`;
}

export function isValidMmDdYyyy(value) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return false;
  const [mm, dd, yyyy] = value.split("/").map(Number);
  const dt = new Date(yyyy, mm - 1, dd);
  return dt.getFullYear() === yyyy && dt.getMonth() === mm - 1 && dt.getDate() === dd;
}

export function formatDisplayDate(mdy) {
  if (!mdy) return "—";
  const iso = mmDdYyyyToIso(mdy);
  if (!iso) return mdy;
  const dt = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return mdy;
  return dt.toLocaleDateString("en-PH", { month: "long", day: "numeric", year: "numeric" });
}

export function daysBetweenInclusive(startIso, endIso) {
  const a = new Date(`${startIso}T00:00:00`);
  const b = new Date(`${endIso}T00:00:00`);
  const ms = b - a;
  return Math.floor(ms / 86400000) + 1;
}
