"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import type { ApiUser } from "@/types";
import { setAccessToken } from "@/lib/axios";

interface AuthContextValue {
  user: ApiUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setAuth: (user: ApiUser, accessToken: string) => void;
  logout: () => Promise<void>;
  clearAuth: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<ApiUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading] = useState(false);

  const setAuth = useCallback((u: ApiUser, accessToken: string) => {
    setUser(u);
    setToken(accessToken);
    setAccessToken(accessToken);
  }, []);

  const clearAuth = useCallback(() => {
    setUser(null);
    setToken(null);
    setAccessToken(null);
  }, []);

  const logout = useCallback(async () => {
    try {
      const { logout: apiLogout } = await import("@/lib/api");
      await apiLogout();
    } catch {
      // ignore
    } finally {
      clearAuth();
      router.push("/login");
    }
  }, [clearAuth, router]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated: !!token && !!user,
      setAuth,
      logout,
      clearAuth,
    }),
    [user, token, isLoading, setAuth, logout, clearAuth]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
