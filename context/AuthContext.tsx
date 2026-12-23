"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { fetchClient } from "@/lib/api";

export type UserRole = "attendee" | "organizer" | "admin";

export interface AuthUser {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: UserRole;
  isBlocked?: boolean;
}

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  setAuth: (user: AuthUser, token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore saved user and token from localStorage when app loads
  useEffect(() => {
    Promise.resolve().then(() => {
      try {
        const savedUser = localStorage.getItem("auth_user");
        const savedToken = localStorage.getItem("auth_token");
        if (savedUser && savedToken) {
          setUser(JSON.parse(savedUser));
          setToken(savedToken);
        }
      } catch {
        localStorage.removeItem("auth_user");
        localStorage.removeItem("auth_token");
      } finally {
        setIsLoading(false);
      }
    });
  }, []);

  // Save user & token into state, localStorage, and client_token cookie (so proxy.ts can read & clear it)
  const setAuth = (newUser: AuthUser, newToken: string) => {
    setUser(newUser);
    setToken(newToken);
    localStorage.setItem("auth_user", JSON.stringify(newUser));
    localStorage.setItem("auth_token", newToken);
    document.cookie = `client_token=${newToken}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
  };

  // Clear user, token, and cookies on logout (client + server)
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("auth_user");
    localStorage.removeItem("auth_token");
    document.cookie = "client_token=; path=/; max-age=0";
    fetchClient.post("/auth/logout", {}).catch(() => {});
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to access auth state anywhere in client components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
