import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function AuthLayout() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-slate-50" />;
  if (isAuthenticated) return <Navigate to="/" replace />;
  return (
    <div className="min-h-screen bg-slate-50">
      <Outlet />
    </div>
  );
}
