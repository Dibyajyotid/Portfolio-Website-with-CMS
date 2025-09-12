"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/UserContext";
import AddBlogModal from "@/components/AddBlogModal";
import { useAuth } from "@/context/AuthContext";

export default function BlogsTab() {
  const { blogs, deleteBlog } = useUser();
  const { authUser } = useAuth();
  const [openAdd, setOpenAdd] = useState(false);

  return (
    <motion.div
      key="blogs"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -50, opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Add Blog Button */}
      {authUser && (
        <div className="flex justify-end">
          <Button onClick={() => setOpenAdd(true)}>+ Add Blog</Button>
        </div>
      )}

      <AddBlogModal open={openAdd} onOpenChange={setOpenAdd} />

      {/* Blog Cards */}
      <div className="grid sm:grid-cols-2 gap-6">
        {blogs.map((blog) => (
          <Card key={blog._id} className="cursor-pointer hover:shadow-lg">
            <CardContent>
              <h3 className="text-lg font-semibold">{blog.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {new Date(blog.createdAt).toLocaleDateString()}
              </p>

              <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
                {blog.content}
              </p>

              {authUser && (
                <div className="flex space-x-2 mt-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => alert("Edit blog modal here")}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteBlog(blog._id)}
                  >
                    Delete
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}
