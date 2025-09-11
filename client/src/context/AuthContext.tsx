"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { User } from "@/types/user";

type AuthContextType = {
  authUser: User | null;
  authLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  // 🔹 Check if user is already logged in (e.g., session or JWT cookie)
  const checkAuth = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setAuthUser(null);
        setAuthLoading(false);
        return;
      }

      const res = await fetch(
        "http://localhost:5000/api/user/auth/check-auth",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();
      if (data.success) {
        setAuthUser(data.user);
      } else {
        setAuthUser(null);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      setAuthUser(null);
      localStorage.removeItem("token");
    } finally {
      setAuthLoading(false);
    }
  };

  // 🔹 Login function
  const login = async (email: string, password: string) => {
    try {
      const res = await fetch("http://localhost:5000/api/user/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      const data = await res.json();
      if (data.success) {
        setAuthUser(data.user);
        localStorage.setItem("token", data.token);
        setAuthLoading(false);
      } else {
        throw new Error(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    } finally {
      setAuthLoading(false);
    }
  };

  // 🔹 Logout function
  const logout = async () => {
    try {
      await fetch("http://localhost:5000/api/user/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      localStorage.removeItem("token");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setAuthUser(null);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{ authUser, authLoading, login, logout, checkAuth }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
