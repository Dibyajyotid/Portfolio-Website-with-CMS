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

  // 🔹 Load user from localStorage on first render (client-side only)
  useEffect(() => {
    const savedUser = localStorage.getItem("authUser");
    if (savedUser) setAuthUser(JSON.parse(savedUser));
    setAuthLoading(false);
  }, []);

  // 🔹 Check auth from backend (refresh user)
  const checkAuth = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setAuthUser(null);
      return;
    }

    try {
      const res = await fetch(
        "https://portfolio-website-with-cms.onrender.com/api/user/auth/check-auth",
        {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();
      if (data._id) {
        setAuthUser(data); // backend returns user object
        localStorage.setItem("authUser", JSON.stringify(data));
      } else {
        setAuthUser(null);
        localStorage.removeItem("authUser");
        localStorage.removeItem("token");
      }
    } catch (err) {
      console.error(err);
      setAuthUser(null);
      localStorage.removeItem("authUser");
      localStorage.removeItem("token");
    }
  };

  // 🔹 Login
  const login = async (email: string, password: string) => {
    try {
      const res = await fetch(
        "https://portfolio-website-with-cms.onrender.com/api/user/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();
      if (data.success && data.user) {
        setAuthUser(data.user);
        localStorage.setItem("authUser", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);
      } else {
        throw new Error(data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  // 🔹 Logout
  const logout = async () => {
    try {
      const token = localStorage.getItem("token");

      await fetch(
        "https://portfolio-website-with-cms.onrender.com/api/user/auth/logout",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include", // if you're using cookies
        }
      );

      localStorage.removeItem("authUser");
      localStorage.removeItem("token");
      setAuthUser(null);
    } catch (error) {
      console.error("Logout error:", error);
      // still clear local state even if backend fails
      localStorage.removeItem("authUser");
      localStorage.removeItem("token");
      setAuthUser(null);
    }
  };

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
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
