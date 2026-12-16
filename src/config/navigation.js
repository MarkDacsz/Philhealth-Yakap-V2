import {
  LayoutDashboard, Users, Stethoscope, FileText, ChartBar, ShieldCheck, ListChecks, ClipboardList, Activity, UserRound, Syringe,
} from "lucide-react";

export const ROLES = {
  ADMIN: "admin",
  NURSE: "nurse",
  DOCTOR: "doctor",
};

export const ROLE_LABELS = {
  admin: "Administrator",
  nurse: "Nurse",
  doctor: "Doctor",
};

export const ROLE_HOME = {
  admin: "/admin/dashboard",
  nurse: "/nurse/dashboard",
  doctor: "/doctor/dashboard",
};

// Navigation per role. Paths reuse existing/centralized routes where possible.
const common = [
  { name: "Validator", path: "/validator", icon: ShieldCheck },
  { name: "Masterlist", path: "/masterlist", icon: ListChecks },
];

export const NAV_BY_ROLE = {
  admin: [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard, end: true },
    { name: "Patients", path: "/patients", icon: Users },
    { name: "Registration", path: "/registration", icon: ClipboardList },
    ...common,
    { name: "Consultation", path: "/consultation", icon: Stethoscope },
    { name: "Claims", path: "/claims", icon: FileText },
    { name: "Reports", path: "/reports", icon: ChartBar },
  ],
  nurse: [
    { name: "Dashboard", path: "/nurse/dashboard", icon: LayoutDashboard, end: true },
    { name: "Patients", path: "/nurse/patients", icon: Users },
    ...common,
    { name: "Vital Signs", path: "/nurse/vital-signs", icon: Activity },
    { name: "FPE", path: "/nurse/fpe", icon: Syringe },
    { name: "Forms", path: "/forms", icon: ClipboardList },
  ],
  doctor: [
    { name: "Dashboard", path: "/doctor/dashboard", icon: LayoutDashboard, end: true },
    { name: "Queue", path: "/doctor/queue", icon: Users },
    ...common,
    { name: "Consultation", path: "/consultation", icon: Stethoscope },
    { name: "Records", path: "/doctor/records", icon: UserRound },
    { name: "Forms", path: "/forms", icon: ClipboardList },
  ],
};

export function getNavForRole(role) {
  return NAV_BY_ROLE[role] || NAV_BY_ROLE.admin;
}
