"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ProjectsTab() {
  const projects = [
    { id: 1, title: "Portfolio Website", desc: "Next.js + Tailwind" },
    { id: 2, title: "E-commerce Store", desc: "React + Stripe" },
  ];

  return (
    <motion.div
      key="projects"
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -50, opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="grid gap-6 sm:grid-cols-2"
    >
      {projects.map((project) => (
        <Card key={project.id} className="p-6">
          <CardContent>
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p className="text-sm text-muted-foreground mt-2">{project.desc}</p>
            <div className="flex space-x-2 mt-4">
              <Button size="sm" variant="outline">
                Edit
              </Button>
              <Button size="sm" variant="destructive">
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
      <Button className="mt-4 w-full sm:col-span-2">+ Add Project</Button>
    </motion.div>
  );
}
