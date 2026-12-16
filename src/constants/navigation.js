import {
  LayoutDashboard,
  Users,
  UserPlus,
  Stethoscope,
  FileText,
  ChartBar,
} from "lucide-react";

export const navigationItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard, end: true },
  { name: "Patients", path: "/patients", icon: Users },
  { name: "Registration", path: "/registration", icon: UserPlus },
  { name: "Consultation", path: "/consultation", icon: Stethoscope },
  { name: "Claims", path: "/claims", icon: FileText },
  { name: "Reports", path: "/reports", icon: ChartBar },
];
