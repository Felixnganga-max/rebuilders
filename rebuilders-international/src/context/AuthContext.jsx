import { createContext, useCallback, useMemo, useState } from "react";

export const AuthContext = createContext(null);

/**
 * MOCK AUTH. No credentials are checked: the forms exist, but anyone can
 * proceed. When the backend is ready, replace the bodies of login(), register()
 * and logout() with real API calls (see hooks/useAuth.js). Nothing else changes.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = useCallback(async ({ email } = {}) => {
    // TODO(backend): POST /api/auth/login
    setUser({ name: "Doris", email: email || "doris@rebuilders.example", role: "admin" });
    return true;
  }, []);

  const register = useCallback(async ({ name, email } = {}) => {
    // TODO(backend): POST /api/auth/register
    setUser({ name: name || "New Member", email: email || "", role: "member" });
    return true;
  }, []);

  const logout = useCallback(() => {
    // TODO(backend): POST /api/auth/logout
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, isAuthenticated: !!user, login, register, logout }), [user, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
