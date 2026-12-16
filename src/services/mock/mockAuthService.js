const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

const USERS = [
  { id: "u-admin", username: "admin", password: "admin123", role: "admin", name: "System Administrator", facility: "YAKAP Demo Clinic" },
  { id: "u-nurse", username: "nurse", password: "nurse123", role: "nurse", name: "Maria Santos, RN", facility: "YAKAP Demo Clinic" },
  { id: "u-doctor", username: "doctor", password: "doctor123", role: "doctor", name: "Dr. Juan Reyes", facility: "YAKAP Demo Clinic" },
];

const STORAGE_KEY = "yakap_auth_user";

export async function authenticateUser({ username, password }) {
  await delay(600);
  const user = USERS.find((u) => u.username === String(username || "").trim().toLowerCase() && u.password === String(password || ""));
  if (!user) {
    const err = new Error("Invalid username or password.");
    err.code = "invalid_credentials";
    throw err;
  }
  const session = { id: user.id, username: user.username, role: user.role, name: user.name, facility: user.facility };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  return session;
}

export function getStoredSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function logoutUser() {
  await delay(150);
  localStorage.removeItem(STORAGE_KEY);
}

export function getDemoAccounts() {
  return USERS.map(({ username, role, name }) => ({ username, role, name }));
}
