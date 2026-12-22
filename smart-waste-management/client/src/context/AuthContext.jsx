import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('swm_user') || 'null'); } catch { return null; }
  });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem('swm_token');
    if (!token) { setLoading(false); return; }
    api('/auth/me').then(data => { setUser(data.user); localStorage.setItem('swm_user', JSON.stringify(data.user)); })
      .catch(() => { localStorage.removeItem('swm_token'); localStorage.removeItem('swm_user'); setUser(null); })
      .finally(() => setLoading(false));
  }, []);
  async function login(email, password) {
    const data = await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    localStorage.setItem('swm_token', data.token); localStorage.setItem('swm_user', JSON.stringify(data.user)); setUser(data.user);
  }
  async function register(name, email, password) {
    const data = await api('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });
    localStorage.setItem('swm_token', data.token); localStorage.setItem('swm_user', JSON.stringify(data.user)); setUser(data.user);
  }
  function logout() { localStorage.removeItem('swm_token'); localStorage.removeItem('swm_user'); setUser(null); }
  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);