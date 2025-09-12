"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useUser } from "@/context/UserContext";

export default function About() {
  const { user, projects, loading } = useUser();

  if (loading) {
    return (
      <section
        id="about"
        className="relative bg-muted/50 py-24 dark:bg-muted/10 md:py-32"
      >
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              About Me
            </h2>
            <div className="mt-4 h-1 w-20 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-8 items-center">
            {/* Profile picture skeleton */}
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Skeleton className="w-full h-full" />
            </div>

            {/* Text + stats skeleton */}
            <div className="space-y-6">
              <Skeleton className="h-8 w-2/3" />
              <Skeleton className="h-20 w-full" />

              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <Skeleton className="h-10 w-16 mx-auto" />
                    <Skeleton className="h-4 w-24 mx-auto mt-2" />
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Skeleton className="h-10 w-16 mx-auto" />
                    <Skeleton className="h-4 w-24 mx-auto mt-2" />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="py-24 md:py-32 text-center">
        <p>No user data available</p>
      </section>
    );
  }

  return (
    <section
      id="about"
      className="relative bg-muted/50 py-24 dark:bg-muted/10 md:py-32"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            About Me
          </h2>
          <div className="mt-4 h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative aspect-square overflow-hidden rounded-2xl"
          >
            <Image
              src={user.profilePicture.url || "/profile-placeholder.png"}
              alt="Profile"
              width={600}
              height={600}
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold">
              {user.heading || "Passionate Backend Developer"}
            </h3>
            <p className="text-muted-foreground">{user.about}</p>

            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <h4 className="text-2xl font-bold text-center text-primary mb-4">
                    Experiences
                  </h4>
                  <div className="space-y-3">
                    {user.experience && user.experience.length > 0 ? (
                      user.experience.map((exp) => (
                        <div
                          key={exp._id}
                          className="border rounded-lg p-3 bg-muted/50 dark:bg-muted/20"
                        >
                          <h5 className="font-semibold">{exp.title}</h5>
                          <p className="text-sm text-muted-foreground">
                            {exp.organization}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {exp.startDate} - {exp.endDate || "Present"}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted-foreground text-center">
                        No experiences added.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
