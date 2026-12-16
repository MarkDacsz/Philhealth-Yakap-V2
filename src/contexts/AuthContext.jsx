import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authenticateUser, getStoredSession, logoutUser } from "../services/mock/mockAuthService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getStoredSession());
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const session = await authenticateUser(credentials);
    setUser(session);
    return session;
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, login, logout, isAuthenticated: !!user }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be used within AuthProvider");
  return ctx;
}
