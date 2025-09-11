"use client";

import { UserContextType, User } from "@/types/user";
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const { authLoading } = useAuth();
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);
  }, []);

  useEffect(() => {
    if (authLoading) return;
    const fetchUserData = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/user/profile", {
          cache: "no-store", // ensure fresh data
        });
        const data = await res.json();
        if (data.success) {
          setUser(data.user);
          setProjects(data.projects);
          setBlogs(data.blogs);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [authLoading]);

  // Function to update user field
  const updateUserField = async <K extends keyof User>(
    field: K,
    value: User[K]
  ): Promise<boolean> => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/user/update/${field}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ [field]: value }),
          credentials: "include",
        }
      );

      const data = await res.json();
      if (data.success) {
        setUser(data.updatedUser); // update context state
        return true;
      }
    } catch (error) {
      console.error("Update failed:", error);
    }
    return false;
  };

  //function to update avatar
  const updateAvatar = async (avatarData: string) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/user/update/profilePicture`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profilePicture: avatarData }),
          credentials: "include",
        }
      );
      const data = await res.json();
      if (data.success) {
        setUser(data.updatedUser); // update context state
        return true;
      }
    } catch (error) {
      console.error("Avatar update failed:", error);
    }
    return false;
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        projects,
        blogs,
        loading,
        updateUserField,
        updateAvatar,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
