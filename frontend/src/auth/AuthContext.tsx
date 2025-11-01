import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import axios from 'axios';

type AuthState = {
  token: string | null;
  email: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const Ctx = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('dayly_token'));
  const [email, setEmail] = useState<string | null>(() => localStorage.getItem('dayly_email'));

  useEffect(() => {
    if (token) localStorage.setItem('dayly_token', token); else localStorage.removeItem('dayly_token');
    if (email) localStorage.setItem('dayly_email', email); else localStorage.removeItem('dayly_email');
    axios.defaults.headers.common.Authorization = token ? `Bearer ${token}` : '';
  }, [token, email]);

  async function doAuth(path: string, emailIn: string, password: string) {
    const res = await axios.post(`/api/auth/${path}`, { email: emailIn, password });
    setToken(res.data.token);
    setEmail(emailIn);
  }

  const value = useMemo<AuthState>(() => ({
    token, email,
    login: (e, p) => doAuth('login', e, p),
    signup: (e, p) => doAuth('signup', e, p),
    logout: () => { setToken(null); setEmail(null); }
  }), [token, email]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth outside provider');
  return v;
}


