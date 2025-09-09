"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import React from "react";
import { useUser } from "@/context/UserContext";
import { Skeleton } from "@/components/ui/skeleton";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { user, loading } = useUser();

  return (
    <footer className="border-t bg-muted/50 py-12 dark:bg-muted/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <Link href="#home" className="text-xl font-bold tracking-tight">
              Portfolio
            </Link>
            {loading ? (
              <Skeleton className="mt-2 h-4 w-40" />
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                Creating digital experiences
              </p>
            )}
          </div>

          <div className="flex gap-4">
            {loading ? (
              <>
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-10 w-10 rounded-full" />
              </>
            ) : (
              <>
                <Link
                  href={user?.github || "#"}
                  className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </Link>
                <Link
                  href="#"
                  className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </Link>
                <Link
                  href={user?.linkedin || "#"}
                  className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </Link>
                <Link
                  href={`mailto:${user?.email || "#"}`}
                  className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5" />
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {currentYear} Dibyajyoti Das. All rights reserved. Built with
            Next.js and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
