import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ShieldPlus, Eye, EyeOff, LogIn, AlertCircle } from "lucide-react";
import { useAuth } from "../../../hooks/useAuth";
import { getDemoAccounts } from "../../../services/mock/mockAuthService";
import { ROLE_HOME, ROLE_LABELS } from "../../../config/navigation";

const DEMO_CREDS = {
  admin: { username: "admin", password: "admin123" },
  nurse: { username: "nurse", password: "nurse123" },
  doctor: { username: "doctor", password: "doctor123" },
};

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const demos = getDemoAccounts();

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!username.trim()) errs.username = "Username is required.";
    if (!password) errs.password = "Password is required.";
    setFieldErrors(errs);
    if (Object.keys(errs).length) return;
    setError("");
    setLoading(true);
    try {
      const session = await login({ username, password });
      if (!remember) {
        // session is stored by mock service for frontend demo; keep simple.
      }
      const from = location.state?.from;
      navigate(from || ROLE_HOME[session.role] || "/", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  const useDemo = (role) => {
    const cred = DEMO_CREDS[role];
    if (!cred) return;
    setUsername(cred.username);
    setPassword(cred.password);
    setError("");
    setFieldErrors({});
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid lg:grid-cols-2">
        <div className="hidden bg-blue-800 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                <ShieldPlus size={24} />
              </div>
              <div>
                <p className="text-lg font-bold">PhilHealth-YAKAP</p>
                <p className="text-sm text-blue-100">Healthcare Management System</p>
              </div>
            </div>
            <h1 className="mt-10 text-3xl font-bold leading-tight">YAKAP 2.0 Primary Care Workflow</h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-blue-100">
              Secure frontend workspace for patient lookup, Primary Care Validator checks, Selection Masterlist review, and role-based nurse/doctor workflows. This environment uses mock data for frontend demonstration only.
            </p>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/10 p-4 text-sm text-blue-50">
            <p className="font-semibold">Access note</p>
            <p className="mt-1 text-blue-100">Accounts are provisioned by system administrators. Public account creation is not available.</p>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-700 text-white"><ShieldPlus size={20} /></div>
              <div>
                <p className="text-base font-bold text-blue-800">PhilHealth-YAKAP</p>
                <p className="text-xs text-slate-500">Healthcare Management System</p>
              </div>
            </div>
          </div>

          <p className="text-sm font-medium text-blue-700">Secure Sign In</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">Sign in to your account</h2>
          <p className="mt-2 text-sm text-slate-500">Use your assigned facility account. No public registration is available.</p>

          {error && (
            <div className="mt-5 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">Sign-in failed</p>
                <p>{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="username" className="mb-1.5 block text-sm font-medium text-slate-700">Username</label>
              <input id="username" name="username" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)}
                className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-blue-100 ${fieldErrors.username ? "border-red-300 focus:border-red-400" : "border-slate-300 focus:border-blue-500"}`}
                placeholder="Enter your username" />
              {fieldErrors.username && <p className="mt-1 text-xs text-red-600">{fieldErrors.username}</p>}
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
              <div className="relative">
                <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)}
                  className={`w-full rounded-lg border px-3 py-2.5 pr-10 text-sm outline-none transition focus:ring-2 focus:ring-blue-100 ${fieldErrors.password ? "border-red-300 focus:border-red-400" : "border-slate-300 focus:border-blue-500"}`}
                  placeholder="Enter your password" />
                <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-slate-700" aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {fieldErrors.password && <p className="mt-1 text-xs text-red-600">{fieldErrors.password}</p>}
            </div>

            <div className="flex items-center justify-between gap-4">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-blue-600" />
                Remember me
              </label>
              <button type="button" onClick={() => setError("Password reset is handled by your system administrator. Please contact your facility administrator.")} className="text-sm font-medium text-blue-700 hover:text-blue-800">
                Forgot password?
              </button>
            </div>

            <button type="submit" disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70">
              <LogIn size={16} />
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Demo access (frontend mock)</p>
            <p className="mt-1 text-xs text-slate-500">Select a role to prefill a local demo account. Credentials are for frontend testing only.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {demos.map((d) => (
                <button key={d.role} type="button" onClick={() => useDemo(d.role)} className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100">
                  {ROLE_LABELS[d.role] || d.role}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">No account? Account creation is managed by administrators only.</p>
        </div>
      </div>
    </div>
  );
}
