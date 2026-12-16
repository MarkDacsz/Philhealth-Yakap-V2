import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X, ShieldPlus, LogOut, UserCircle2 } from "lucide-react";
import { getNavForRole, ROLE_LABELS } from "../../config/navigation";
import { useAuth } from "../../hooks/useAuth";

function navLinkClass({ isActive }) {
  return [
    "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
  ].join(" ");
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = getNavForRole(user?.role || "admin");

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-700 text-white shadow-sm">
            <ShieldPlus size={20} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-bold leading-tight text-blue-800">PhilHealth-YAKAP</p>
            <p className="hidden text-xs text-slate-500 sm:block">Healthcare Management System</p>
          </div>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.path} to={item.path} end={item.end} className={navLinkClass}>
                <Icon size={16} aria-hidden="true" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 md:flex">
            <UserCircle2 size={16} className="text-slate-500" />
            <div className="leading-tight">
              <p className="text-xs font-semibold text-slate-700">{user?.name || "User"}</p>
              <p className="text-[11px] text-slate-500">{ROLE_LABELS[user?.role] || "Administrator"}</p>
            </div>
          </div>
          <button type="button" onClick={handleLogout} className="hidden items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 sm:inline-flex" title="Sign out">
            <LogOut size={15} />
            <span>Logout</span>
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-primary-nav" aria-label="Primary mobile" className="border-t border-slate-200 bg-white px-4 py-3 shadow-sm lg:hidden">
          <div className="mb-3 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
            <div>
              <p className="text-sm font-semibold text-slate-800">{user?.name || "User"}</p>
              <p className="text-xs text-slate-500">{ROLE_LABELS[user?.role] || "Administrator"}</p>
            </div>
            <button type="button" onClick={handleLogout} className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100">
              <LogOut size={14} /> Logout
            </button>
          </div>
          <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.path} to={item.path} end={item.end} className={navLinkClass} onClick={() => setMobileOpen(false)}>
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
