"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/UserContext";
import { Edit3, Plus, Trash2, ExternalLink, Github } from "lucide-react";
import { Badge } from "../ui/badge";
import React, { useState } from "react";
import { Project } from "@/types/user";

// Helper to convert File to Base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export default function ProjectsTab() {
  const { projects, addProject, deleteProject, updateProjectField } = useUser();
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isEditingId, setIsEditingId] = useState<string | null>(null);
  const [newProjectData, setNewProjectData] = useState<Partial<Project>>({});
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  // Start editing a project
  const startEditing = (project: Project) => {
    setEditingProject({ ...project });
    setIsEditingId(project._id);
    setCoverPreview(project.coverImage?.url || null);
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingProject(null);
    setIsEditingId(null);
    setNewProjectData({});
    setCoverFile(null);
    setCoverPreview(null);
  };

  // Save updates
  // const saveProject = async () => {
  //   if (!editingProject) return;

  //   for (const key of Object.keys(editingProject) as (keyof Project)[]) {
  //     let value: string | number | string[] = editingProject[key] as any;

  //     if (key === "coverImage" && coverFile) {
  //       value = await fileToBase64(coverFile);
  //     }

  //     await updateProjectField(editingProject._id!, key, value);
  //   }

  //   cancelEditing();
  // };
  const saveProject = async () => {
  if (!editingProject) return;

  for (const key of Object.keys(editingProject) as (keyof Project)[]) {
    const rawValue = editingProject[key];
    
    if (key === "coverImage" && coverFile) {
      const base64Value = await fileToBase64(coverFile);
      await updateProjectField(editingProject._id!, key, {
        url: base64Value,
        public_id: editingProject.coverImage?.public_id || "",
      });
    } else if (typeof rawValue === 'string' || typeof rawValue === 'number' || Array.isArray(rawValue)) {
      await updateProjectField(editingProject._id!, key, rawValue);
    }
    // Skip other types that shouldn't be sent to updateProjectField
  }

  cancelEditing();
};

  // Add new project
  const handleAddProject = async () => {
    if (!newProjectData.title || !newProjectData.description) return;

    const coverBase64 = coverPreview || undefined;

    await addProject({
      ...newProjectData,
      coverImage: coverBase64,
    } as unknown as Project);

    setNewProjectData({});
    setCoverFile(null);
    setCoverPreview(null);
    setIsEditingId(null);
  };

  // Handle cover file selection
  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setCoverFile(file);
      const reader = new FileReader();
      reader.onload = () => setCoverPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setCoverFile(null);
      setCoverPreview(null);
    }
  };

  return (
    <motion.div
      key="projects"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="max-w-8xl mx-auto space-y-6 px-4"
    >
      <Card className="p-6 md:p-8 bg-card/80 border border-border/50 rounded-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Projects</h2>
          <Button
            size="sm"
            onClick={() => setIsEditingId("new")}
            className="flex items-center gap-1"
          >
            <Plus className="h-4 w-4" /> Add Project
          </Button>
        </div>

        {/* Add New Project Form */}
        {isEditingId === "new" && (
          <Card className="p-4 mb-4 shadow-md">
            <CardContent className="space-y-2">
              <input
                type="text"
                placeholder="Title"
                value={newProjectData.title || ""}
                onChange={(e) =>
                  setNewProjectData({
                    ...newProjectData,
                    title: e.target.value,
                  })
                }
                className="border rounded px-2 py-1 w-full"
              />
              <textarea
                rows={3}
                placeholder="Description"
                value={newProjectData.description || ""}
                onChange={(e) =>
                  setNewProjectData({
                    ...newProjectData,
                    description: e.target.value,
                  })
                }
                className="border rounded px-2 py-1 w-full"
              />
              <input
                type="text"
                placeholder="Tags (comma separated)"
                value={newProjectData.tags?.join(", ") || ""}
                onChange={(e) =>
                  setNewProjectData({
                    ...newProjectData,
                    tags: e.target.value.split(",").map((t) => t.trim()),
                  })
                }
                className="border rounded px-2 py-1 w-full"
              />
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="coverImage"
                  className="cursor-pointer rounded-md border border-border/50 bg-muted px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted/80 flex items-center justify-center gap-2"
                >
                  Upload Cover Image
                </label>
                <input
                  id="coverImage"
                  type="file"
                  accept="image/*"
                  onChange={handleCoverChange}
                  className="hidden"
                />
                {coverPreview && (
                  <img
                    src={coverPreview}
                    alt="Cover Preview"
                    className="w-full max-h-48 object-contain rounded-md my-2 border"
                  />
                )}
              </div>
              <input
                type="text"
                placeholder="Live Link"
                value={newProjectData.liveLink || ""}
                onChange={(e) =>
                  setNewProjectData({
                    ...newProjectData,
                    liveLink: e.target.value,
                  })
                }
                className="border rounded px-2 py-1 w-full"
              />
              <input
                type="text"
                placeholder="Source Code Link"
                value={newProjectData.sourceCodeLink || ""}
                onChange={(e) =>
                  setNewProjectData({
                    ...newProjectData,
                    sourceCodeLink: e.target.value,
                  })
                }
                className="border rounded px-2 py-1 w-full"
              />
              <div className="flex gap-2 pt-2">
                <Button size="sm" onClick={handleAddProject}>
                  Add
                </Button>
                <Button size="sm" variant="outline" onClick={cancelEditing}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Projects List */}
        {projects?.length ? (
          <div className="grid sm:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project._id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-4 shadow-md">
                  <CardContent className="space-y-2">
                    {isEditingId === project._id ? (
                      <>
                        {/* Edit Form */}
                        <input
                          type="text"
                          value={editingProject?.title || ""}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject!,
                              title: e.target.value,
                            })
                          }
                          className="border rounded px-2 py-1 w-full"
                        />
                        <textarea
                          rows={2}
                          value={editingProject?.description || ""}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject!,
                              description: e.target.value,
                            })
                          }
                          className="border rounded px-2 py-1 w-full"
                        />
                        <input
                          type="text"
                          placeholder="Tags (comma separated)"
                          value={editingProject?.tags?.join(", ") || ""}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject!,
                              tags: e.target.value
                                .split(",")
                                .map((t) => t.trim()),
                            })
                          }
                          className="border rounded px-2 py-1 w-full"
                        />
                        <div className="flex flex-col gap-1">
                          <label
                            htmlFor={`coverImage-${project._id}`}
                            className="cursor-pointer rounded-md border border-border/50 bg-muted px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted/80 flex items-center justify-center gap-2"
                          >
                            Upload Cover Image
                          </label>
                          <input
                            id={`coverImage-${project._id}`}
                            type="file"
                            accept="image/*"
                            onChange={handleCoverChange}
                            className="hidden"
                          />
                          {coverPreview && (
                            <img
                              src={coverPreview}
                              alt="Cover Preview"
                              className="w-full max-h-48 object-contain rounded-md my-2 border"
                            />
                          )}
                        </div>
                        <input
                          type="text"
                          placeholder="Live Link"
                          value={editingProject?.liveLink || ""}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject!,
                              liveLink: e.target.value,
                            })
                          }
                          className="border rounded px-2 py-1 w-full"
                        />
                        <input
                          type="text"
                          placeholder="Source Code Link"
                          value={editingProject?.sourceCodeLink || ""}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject!,
                              sourceCodeLink: e.target.value,
                            })
                          }
                          className="border rounded px-2 py-1 w-full"
                        />
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" onClick={saveProject}>
                            Save
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={cancelEditing}
                          >
                            Cancel
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            className="ml-auto"
                            onClick={() => {
                              deleteProject(project._id!);
                              cancelEditing();
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </>
                    ) : (
                      <>
                        {project.coverImage && (
                          <img
                            src={project.coverImage.url}
                            alt={project.title}
                            className="w-full max-h-48 object-contain rounded-md my-2 border"
                          />
                        )}
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-semibold">
                            {project.title}
                          </h3>
                          <Edit3
                            className="h-4 w-4 cursor-pointer ml-auto"
                            onClick={() => startEditing(project)}
                          />
                          <Trash2
                            className="h-4 w-4 cursor-pointer text-red-500"
                            onClick={() => deleteProject(project._id!)}
                          />
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {project.description}
                        </p>
                        {project.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag, i) => (
                              <Badge key={i} variant="secondary">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                        {/* Links */}
                        <div className="flex gap-4 mt-2">
                          {project.liveLink && (
                            <a
                              href={project.liveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-blue-500 hover:underline"
                            >
                              <ExternalLink className="h-4 w-4" /> Live
                            </a>
                          )}
                          {project.sourceCodeLink && (
                            <a
                              href={project.sourceCodeLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-gray-700 hover:underline"
                            >
                              <Github className="h-4 w-4" /> Code
                            </a>
                          )}
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No projects added yet.</p>
        )}
      </Card>
    </motion.div>
  );
}
