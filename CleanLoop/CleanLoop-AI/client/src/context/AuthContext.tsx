import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { api } from '../lib/api';

type User = { id: string; name: string; email: string; role: string; area?: string };
type AuthContextType = { user: User | null; loading: boolean; login: (email: string, password: string) => Promise<void>; register: (data: any) => Promise<void>; logout: () => void };
const AuthContext = createContext<AuthContextType | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (localStorage.getItem('cleanloop_token')) api<{user:User}>('/auth/me').then(d => setUser(d.user)).catch(() => localStorage.removeItem('cleanloop_token')).finally(() => setLoading(false));
    else setLoading(false);
  }, []);
  async function login(email: string, password: string) {
    const data = await api<{token:string;user:User}>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    localStorage.setItem('cleanloop_token', data.token); setUser(data.user);
  }
  async function register(input: any) {
    const data = await api<{token:string;user:User}>('/auth/register', { method: 'POST', body: JSON.stringify(input) });
    localStorage.setItem('cleanloop_token', data.token); setUser(data.user);
  }
  function logout() { localStorage.removeItem('cleanloop_token'); setUser(null); }
  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error('useAuth must be used inside AuthProvider'); return value; }
