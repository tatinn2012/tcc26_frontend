import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { api, setAccessToken } from '../lib/api';

export interface User {
  id: string;
  nome: string;
  email: string;
  status: string;
  criadoEm?: string;
  atualizadoEm?: string;
}

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  signIn: (email: string, senha: string) => Promise<void>;
  signUp: (nome: string, email: string, senha: string) => Promise<void>;
  signOut: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = 'truco-championship-token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(STORAGE_KEY));
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const persistToken = useCallback((value: string | null) => {
    setToken(value);
    setAccessToken(value);
    if (value) sessionStorage.setItem(STORAGE_KEY, value);
    else sessionStorage.removeItem(STORAGE_KEY);
  }, []);

  const refreshUser = useCallback(async () => {
    const result = await api<{ user: User }>('/users/me');
    setUser(result.user);
  }, []);

  useEffect(() => {
    setAccessToken(token);
    if (!token) {
      setLoading(false);
      return;
    }
    api<{ user: User }>('/users/me')
      .then((result) => setUser(result.user))
      .catch(() => {
        persistToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [token, persistToken]);

  const signIn = useCallback(async (email: string, senha: string) => {
    const result = await api<{ token: string; user: User }>('/users/login', {
      method: 'POST', body: JSON.stringify({ email, senha }),
    });
    persistToken(result.token);
    setUser(result.user);
  }, [persistToken]);

  const signUp = useCallback(async (nome: string, email: string, senha: string) => {
    const result = await api<{ token: string; user: User }>('/users/register', {
      method: 'POST', body: JSON.stringify({ nome, email, senha }),
    });
    persistToken(result.token);
    setUser(result.user);
  }, [persistToken]);

  const signOut = useCallback(() => {
    persistToken(null);
    setUser(null);
  }, [persistToken]);

  const value = useMemo(() => ({ user, token, loading, signIn, signUp, signOut, refreshUser }), [user, token, loading, signIn, signUp, signOut, refreshUser]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth precisa estar dentro de AuthProvider.');
  return context;
}
