"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/UserContext";
import { NewBlog } from "@/types/user";

type AddBlogModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function AddBlogModal({
  open,
  onOpenChange,
}: AddBlogModalProps) {
  const { addBlog } = useUser();

  const [form, setForm] = useState<NewBlog>({
    title: "",
    content: "",
    coverImage: "",
    tags: [],
  });

  const [tagsString, setTagsString] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  // Convert file to base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setForm({ ...form, coverImage: base64String });
      setPreview(base64String);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (!form.title || !form.content || !form.coverImage)
      return alert("Title, content, and cover image are required");

    const success = await addBlog({
      ...form,
      tags: tagsString ? tagsString.split(",").map((t) => t.trim()) : [],
    });

    if (success) {
      setForm({ title: "", content: "", coverImage: "", tags: [] });
      setTagsString("");
      setPreview(null);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Blog</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3 mt-2">
          <Input
            placeholder="Blog Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <Textarea
            placeholder="Content"
            rows={8}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />

          <Input type="file" accept="image/*" onChange={handleFileChange} />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-2 w-full h-48 object-cover rounded"
            />
          )}

          <Input
            placeholder="Tags (comma separated)"
            value={tagsString}
            onChange={(e) => setTagsString(e.target.value)}
          />
        </div>

        <DialogFooter>
          <Button onClick={handleSubmit}>Add Blog</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
