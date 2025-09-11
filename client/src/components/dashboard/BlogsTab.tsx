"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function BlogsTab() {
  const blogs = [
    { id: 1, title: "Understanding React Hooks", date: "2025-09-01" },
    { id: 2, title: "Next.js Best Practices", date: "2025-08-15" },
  ];

  return (
    <motion.div
      key="blogs"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -50, opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {blogs.map((blog) => (
        <Card key={blog.id} className="p-6">
          <CardContent>
            <h3 className="text-lg font-semibold">{blog.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{blog.date}</p>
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
      <Button className="mt-4 w-full">+ Add Blog</Button>
    </motion.div>
  );
}
