"use client";

import {
  UserContextType,
  User,
  Project,
  Blog,
  Experience,
  Skill,
  NewSkill,
  NewBlog,
} from "@/types/user";
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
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
        const res = await fetch(
          "https://portfolio-website-with-cms.onrender.com/api/user/profile",
          {
            cache: "no-store", // ensure fresh data
          }
        );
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

  //user Profile management functions
  // Function to update user field
  const updateUserField = async <K extends keyof User>(
    field: K,
    value: User[K]
  ): Promise<boolean> => {
    if (!token) return false;
    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/user/update/${field}`,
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
    if (!token) return false;
    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/user/update/profilePicture`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ profilePicture: avatarData }),
          // credentials: "include",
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

  //Project management functions
  //update a single project fields
  const updateProjectField = async <K extends keyof Project>(
    projectId: string,
    field: K,
    value: Project[K] | string | number | string[]
  ): Promise<boolean> => {
    if (!token) return false;

    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/projects/update/${projectId}/${field}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ [field]: value }),
        }
      );

      const data = await res.json();
      if (data.success) {
        setProjects((prev) =>
          prev.map((p) => (p._id === projectId ? data.updatedProject : p))
        );
        return true;
      }
    } catch (error) {
      console.error("Update project failed:", error);
    }

    return false;
  };

  //add a new project
  const addProject = async (project: Partial<Project>): Promise<boolean> => {
    if (!token) return false;

    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/projects`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(project),
        }
      );

      const data = await res.json();
      if (data.success) {
        setProjects((prev) => [...prev, data.project]);
        return true;
      }
    } catch (error) {
      console.error("Add project failed:", error);
    }

    return false;
  };

  // Delete a project
  const deleteProject = async (projectId: string): Promise<void> => {
    if (!token) return;
    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/projects/${projectId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await res.json();
      if (data.success) {
        setProjects((prev) => prev.filter((p) => p._id !== projectId));
      }
    } catch (error) {
      console.error("Delete project failed:", error);
    }
  };

  //Blogs management functions
  //add a new blog
  const addBlog = async (blog: NewBlog): Promise<boolean> => {
    if (!token) return false;
    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/blogs`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(blog),
        }
      );
      const data = await res.json();
      if (data.success) {
        setBlogs((prev) => [...prev, data.blog]);
        return true;
      }
    } catch (error) {
      console.error("Add blog failed:", error);
    }
    return false;
  };

  //update blog fields
  const updateBlogField = async <K extends keyof Blog>(
    blogId: string,
    field: K,
    value: Blog[K]
  ): Promise<boolean> => {
    if (!token) return false;
    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/blogs/update/${blogId}/${field}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ [field]: value }),
        }
      );
      const data = await res.json();
      if (data.success) {
        setBlogs((prev) =>
          prev.map((b) => (b._id === blogId ? data.updatedBlog : b))
        );
        return true;
      }
    } catch (error) {
      console.error("Update blog failed:", error);
    }
    return false;
  };

  //delete blog
  const deleteBlog = async (blogId: string): Promise<void> => {
    if (!token) return;
    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/blogs/${blogId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      if (data.success)
        setBlogs((prev) => prev.filter((b) => b._id !== blogId));
    } catch (error) {
      console.error("Delete blog failed:", error);
    }
  };

  //experince management functions
  //add experience
  const addExperience = async (
    experience: Partial<Experience>
  ): Promise<boolean> => {
    if (!token) return false;
    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/user/experience`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(experience),
        }
      );
      const data = await res.json();
      if (data.success && user) {
        setUser({ ...user, experience: data.user.experience });
        return true;
      }
    } catch (error) {
      console.error("Add experience failed:", error);
    }
    return false;
  };

  //delete experience
  const deleteExperience = async (expId: string): Promise<void> => {
    if (!token) return;
    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/user/experience/${expId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      if (data.success && user) {
        setUser({ ...user, experience: data.user.experience });
      }
    } catch (error) {
      console.error("Delete experience failed:", error);
    }
  };

  //skills management functions
  //add skill
  const addSkill = async (skillData: NewSkill): Promise<boolean> => {
    if (!token) return false;
    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/user/skills`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(skillData),
        }
      );
      const data = await res.json();
      if (data.success && user) {
        setUser({ ...user, skills: data.user.skills });
        return true;
      }
    } catch (error) {
      console.error("Add skill failed:", error);
    }
    return false;
  };

  //deleteskill
  const deleteSkill = async (skillId: string): Promise<void> => {
    if (!token) return;
    try {
      const res = await fetch(
        `https://portfolio-website-with-cms.onrender.com/api/user/skills/${skillId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      if (data.success && user) {
        setUser({ ...user, skills: data.user.skills });
      }
    } catch (error) {
      console.error("Delete skill failed:", error);
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        projects,
        blogs,
        loading,
        setUser,
        updateUserField,
        updateAvatar,
        addProject,
        updateProjectField,
        deleteProject,
        addBlog,
        updateBlogField,
        deleteBlog,
        addExperience,
        deleteExperience,
        addSkill,
        deleteSkill,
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
