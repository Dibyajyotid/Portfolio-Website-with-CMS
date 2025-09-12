"use client";

import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProfileTab from "@/components/dashboard/ProfileTab";
import ProjectsTab from "@/components/dashboard/ProjectsTab";
import BlogsTab from "@/components/dashboard/BlogsTab";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { authUser, authLoading, checkAuth } = useAuth(); // include authLoading
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (!authLoading && !authUser) {
      router.replace("/login"); // redirect if not logged in
    }
  }, [authUser, authLoading]);

  // Return null while redirecting
  if (!authUser || authLoading)
    return <p className="text-center mt-20">Loading...</p>;

  return (
    <section className="relative bg-muted/50 py-16 dark:bg-muted/10 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-4xl text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Dashboard
          </h1>
          <div className="mt-4 h-1 w-20 bg-primary mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted-foreground">
            Manage your profile, projects, and blogs easily.
          </p>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="profile" className="mt-12 w-full">
          <TabsList className="flex justify-center space-x-4">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="blogs">Blogs</TabsTrigger>
          </TabsList>

          <div className="mt-10">
            <TabsContent value="profile">
              <ProfileTab />
            </TabsContent>
            <TabsContent value="projects">
              <ProjectsTab />
            </TabsContent>
            <TabsContent value="blogs">
              <BlogsTab />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
