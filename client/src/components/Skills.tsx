"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Database,
  Layout,
  Server,
  Palette,
  Smartphone,
  Code2,
  Sparkles,
} from "lucide-react";
import { useUser } from "@/context/UserContext";
import { Skill } from "@/types/user";

const iconMap: Record<string, React.ReactNode> = {
  "Frontend Development": <Layout className="h-10 w-10 text-primary" />,
  "Backend Development": <Server className="h-10 w-10 text-primary" />,
  "Database Management": <Database className="h-10 w-10 text-primary" />,
  "UI/UX Design": <Palette className="h-10 w-10 text-primary" />,
  "Mobile Development": <Smartphone className="h-10 w-10 text-primary" />,
  DevOps: <Code2 className="h-10 w-10 text-primary" />,
};

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const { user, loading } = useUser();

  useEffect(() => {
    if (user?.skills) setSkills(user.skills);
  }, [user]);

  const skeletonArray = Array.from({ length: 2 });

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            My Skills
          </h2>
          <div className="mt-4 h-1 w-20 bg-primary mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted-foreground">
            Here are some of the technologies and skills I&apos;ve worked with
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? skeletonArray.map((_, index) => (
                <Card key={index} className="h-full p-6">
                  <CardContent className="p-6">
                    <div className="mb-4 h-12 w-12 rounded-full">
                      <Skeleton className="h-12 w-12 rounded-full" />
                    </div>
                    <Skeleton className="mb-2 h-6 w-3/4" />
                    <Skeleton className="mb-4 h-4 w-full" />
                    <div className="flex flex-wrap gap-2">
                      <Skeleton className="h-6 w-16 rounded-full" />
                      <Skeleton className="h-6 w-16 rounded-full" />
                      <Skeleton className="h-6 w-16 rounded-full" />
                    </div>
                  </CardContent>
                </Card>
              ))
            : skills.map((skill, index) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        {iconMap[skill.title] || (
                          <Sparkles className="h-10 w-10 text-primary" />
                        )}
                      </div>
                      <h3 className="mb-2 text-xl font-bold">{skill.title}</h3>
                      <p className="mb-4 text-muted-foreground">
                        {skill.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {skill.technologies?.map((tech: string) => (
                          <span
                            key={tech}
                            className="rounded-full bg-secondary px-3 py-1 text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
