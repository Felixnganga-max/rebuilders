import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { api, getToken, setToken } from "../lib/api";

export const AuthContext = createContext(null);

/** Real auth against the backend. The token is stored by lib/api.js and restored on page load. */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => !!getToken()); // true while a saved session is being checked

  useEffect(() => {
    if (!getToken()) return;
    api("/auth/me")
      .then((r) => setUser(r.user))
      .catch(() => setToken(null))
      .finally(() => setLoading(false));
  }, []);

  const start = ({ user: u, token }) => {
    setToken(token);
    setUser(u);
    return u;
  };

  const login = useCallback(async ({ email, password } = {}) => start(await api("/auth/login", { method: "POST", body: { email, password } })), []);
  const register = useCallback(
    async ({ name, email, password } = {}) => start(await api("/auth/register", { method: "POST", body: { name, email, password } })),
    []
  );
  const logout = useCallback(() => {
    api("/auth/logout", { method: "POST", body: {} }).catch(() => {});
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, isAuthenticated: !!user, isAdmin: user?.role === "admin", login, register, logout }),
    [user, loading, login, register, logout]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
