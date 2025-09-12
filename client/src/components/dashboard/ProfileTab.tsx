"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUser } from "@/context/UserContext";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Edit3,
  Code2,
  Camera,
  Plus,
  Trash2,
  Briefcase,
} from "lucide-react";
import { Badge } from "../ui/badge";
import React, { useState } from "react";
import { User, EditableFields } from "@/types/user";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ProfileTab() {
  const {
    user,
    updateUserField,
    updateAvatar,
    addSkill,
    deleteSkill,
    addExperience,
    deleteExperience,
  } = useUser();

  const [isEditing, setIsEditing] = useState<keyof EditableFields | null>(null);
  const [formData, setFormData] = useState<Partial<User>>({});
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  // Modal state
  const [openSkillModal, setOpenSkillModal] = useState(false);
  const [openExperienceModal, setOpenExperienceModal] = useState(false);

  // Form state
  const [skillForm, setSkillForm] = useState({
    title: "",
    description: "",
    technologies: "",
  });

  const [experienceForm, setExperienceForm] = useState<{
    title: string;
    organization: string;
    description: string;
    type: "full-time-job" | "internship";
    startDate: string;
    endDate: string;
    isCurrentlyWorking: boolean;
  }>({
    title: "",
    organization: "",
    description: "",
    type: "full-time-job",
    startDate: "",
    endDate: "",
    isCurrentlyWorking: false,
  });

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-pulse flex flex-col items-center">
          <div className="rounded-full bg-muted h-24 w-24 mb-4"></div>
          <div className="h-6 bg-muted rounded w-48 mb-2"></div>
          <div className="h-4 bg-muted rounded w-32"></div>
        </div>
      </div>
    );
  }

  /** Handlers **/
  const handleSave = async <K extends keyof User>(field: K) => {
    await updateUserField(field, formData[field] as User[K]);
    setIsEditing(null);
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = async () => {
      if (typeof reader.result === "string") {
        setSelectedImg(reader.result);
        await updateAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSkill = async () => {
    await addSkill({
      title: skillForm.title,
      description: skillForm.description,
      technologies: skillForm.technologies
        ? skillForm.technologies.split(",").map((t) => t.trim())
        : [],
    });
    setSkillForm({ title: "", description: "", technologies: "" });
    setOpenSkillModal(false);
  };

  const handleDeleteSkill = async (id: string) => {
    await deleteSkill(id);
  };

  const handleAddExperience = async () => {
    await addExperience({
      title: experienceForm.title,
      organization: experienceForm.organization,
      description: experienceForm.description,
      type: experienceForm.type,
      startDate: experienceForm.startDate,
      endDate: experienceForm.isCurrentlyWorking
        ? null
        : experienceForm.endDate || null,
      isCurrentlyWorking: experienceForm.isCurrentlyWorking,
    });
    setExperienceForm({
      title: "",
      organization: "",
      description: "",
      type: "full-time-job",
      startDate: "",
      endDate: "",
      isCurrentlyWorking: false,
    });
    setOpenExperienceModal(false);
  };

  const handleDeleteExperience = async (id: string) => {
    await deleteExperience(id);
  };

  /** Editable Field Component **/
  const EditableField = <K extends keyof EditableFields>({
    field,
    label,
    type = "text",
    icon,
  }: {
    field: K;
    label: string;
    type?: "text" | "textarea";
    icon?: React.ReactNode;
  }) => {
    const value = formData[field] ?? user[field];
    return (
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold uppercase">{label}</label>
        {isEditing === field ? (
          <div className="flex gap-2 items-center">
            {type === "textarea" ? (
              <Textarea
                rows={3}
                value={value as string}
                onChange={(e) =>
                  setFormData({ ...formData, [field]: e.target.value })
                }
              />
            ) : (
              <Input
                type="text"
                value={value as string}
                onChange={(e) =>
                  setFormData({ ...formData, [field]: e.target.value })
                }
              />
            )}
            <Button size="sm" onClick={() => handleSave(field)}>
              Save
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsEditing(null)}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {icon}
            <span className="text-foreground/80">{value as string}</span>
            <Edit3
              className="h-4 w-4 cursor-pointer ml-auto"
              onClick={() => setIsEditing(field)}
            />
          </div>
        )}
      </div>
    );
  };

  /** JSX **/
  return (
    <motion.div
      key="profile"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="max-w-4xl mx-auto space-y-6"
    >
      {/* Profile Card */}
      <Card className="p-6 md:p-8 bg-card/80 backdrop-blur-sm border border-border/50 shadow-xl rounded-2xl overflow-hidden">
        <CardContent className="flex flex-col md:flex-row md:items-start md:space-x-8 p-0">
          {/* Avatar */}
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="flex flex-col items-center md:items-start mb-6 md:mb-0"
          >
            <div className="relative group">
              <Avatar className="h-28 w-28 border-4 border-background shadow-lg ring-2 ring-primary/20">
                <AvatarImage
                  src={selectedImg || user.profilePicture.url}
                  alt={user.fullName}
                />
                <AvatarFallback className="text-lg bg-gradient-to-r from-primary to-primary/70 text-primary-foreground">
                  {user.fullName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 rounded-full cursor-pointer transition">
                <Camera className="h-6 w-6 text-white" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </label>
            </div>
          </motion.div>

          {/* Details */}
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold">{user.fullName}</h2>
            <EditableField field="heading" label="Heading" />
            <EditableField field="about" label="About" type="textarea" />
            <EditableField
              field="phoneNumber"
              label="Phone"
              icon={<Phone className="h-4 w-4 text-primary" />}
            />
            <EditableField
              field="github"
              label="GitHub"
              icon={<Github className="h-4 w-4 text-primary" />}
            />
            <EditableField
              field="linkedin"
              label="LinkedIn"
              icon={<Linkedin className="h-4 w-4 text-primary" />}
            />

            {/* Contact */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
              <Mail className="h-4 w-4 text-primary" />
              <span>{user.email}</span>
            </div>

            {/* Meta */}
            <div className="pt-6 border-t text-sm text-muted-foreground flex gap-4">
              <span>
                Joined {new Date(user.createdAt).toLocaleDateString()}
              </span>
              <span>
                Updated {new Date(user.updatedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card className="p-6 md:p-8 mt-5 bg-card/80 border border-border/50 rounded-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Skills</h2>
          <Button size="sm" onClick={() => setOpenSkillModal(true)}>
            <Plus className="h-4 w-4 mr-2" /> Add Skill
          </Button>
        </div>

        {user.skills?.length ? (
          <div className="grid sm:grid-cols-2 gap-6">
            {user.skills.map((skill) => (
              <motion.div
                key={skill._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="p-4 shadow-md">
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Code2 className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold">{skill.title}</h3>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="ml-auto"
                        onClick={() => handleDeleteSkill(skill._id!)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {skill.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {skill.technologies.map((tech, i) => (
                        <Badge key={i} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No skills added yet.</p>
        )}
      </Card>

      {/* Skill Modal */}
      <Dialog open={openSkillModal} onOpenChange={setOpenSkillModal}>
        <DialogContent className="space-y-4">
          <DialogHeader>
            <DialogTitle>Add Skill</DialogTitle>
          </DialogHeader>
          <Input
            placeholder="Title"
            value={skillForm.title}
            onChange={(e) =>
              setSkillForm({ ...skillForm, title: e.target.value })
            }
          />
          <Textarea
            placeholder="Description"
            value={skillForm.description}
            onChange={(e) =>
              setSkillForm({ ...skillForm, description: e.target.value })
            }
          />
          <Input
            placeholder="Technologies (comma separated)"
            value={skillForm.technologies}
            onChange={(e) =>
              setSkillForm({ ...skillForm, technologies: e.target.value })
            }
          />
          <DialogFooter>
            <Button onClick={handleAddSkill}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Experiences */}
      <Card className="p-6 md:p-8 mt-5 bg-card/80 border border-border/50 rounded-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Experiences</h2>
          <Button size="sm" onClick={() => setOpenExperienceModal(true)}>
            <Plus className="h-4 w-4 mr-2" /> Add Experience
          </Button>
        </div>

        {user.experience?.length ? (
          <div className="grid sm:grid-cols-2 gap-6">
            {user.experience.map((exp) => (
              <motion.div
                key={exp._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="p-4 shadow-md">
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold">{exp.title}</h3>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="ml-auto"
                        onClick={() => handleDeleteExperience(exp._id!)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-sm font-medium">{exp.organization}</p>
                    <p className="text-sm text-muted-foreground">
                      {exp.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(exp.startDate).toLocaleDateString()} -{" "}
                      {exp.isCurrentlyWorking
                        ? "Present"
                        : exp.endDate
                        ? new Date(exp.endDate).toLocaleDateString()
                        : "N/A"}
                    </p>
                    <Badge variant="outline">{exp.type}</Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No experiences added yet.</p>
        )}
      </Card>

      {/* Experience Modal */}
      <Dialog open={openExperienceModal} onOpenChange={setOpenExperienceModal}>
        <DialogContent className="space-y-4">
          <DialogHeader>
            <DialogTitle>Add Experience</DialogTitle>
          </DialogHeader>

          <Input
            placeholder="Job Title"
            value={experienceForm.title}
            onChange={(e) =>
              setExperienceForm({ ...experienceForm, title: e.target.value })
            }
          />
          <Input
            placeholder="Organization"
            value={experienceForm.organization}
            onChange={(e) =>
              setExperienceForm({
                ...experienceForm,
                organization: e.target.value,
              })
            }
          />
          <Textarea
            placeholder="Description"
            value={experienceForm.description}
            onChange={(e) =>
              setExperienceForm({
                ...experienceForm,
                description: e.target.value,
              })
            }
          />

          {/* Type select */}
          <label className="text-sm font-semibold">Type</label>
          <select
            className="w-full border rounded px-2 py-1 text-sm"
            value={experienceForm.type}
            onChange={(e) =>
              setExperienceForm({
                ...experienceForm,
                type: e.target.value as "full-time-job" | "internship",
              })
            }
          >
            <option value="full-time-job">Full-time Job</option>
            <option value="internship">Internship</option>
          </select>

          <Input
            type="date"
            value={experienceForm.startDate}
            onChange={(e) =>
              setExperienceForm({
                ...experienceForm,
                startDate: e.target.value,
              })
            }
          />
          {!experienceForm.isCurrentlyWorking && (
            <Input
              type="date"
              value={experienceForm.endDate}
              onChange={(e) =>
                setExperienceForm({
                  ...experienceForm,
                  endDate: e.target.value,
                })
              }
            />
          )}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={experienceForm.isCurrentlyWorking}
              onChange={(e) =>
                setExperienceForm({
                  ...experienceForm,
                  isCurrentlyWorking: e.target.checked,
                })
              }
            />
            <span className="text-sm">Currently Working Here</span>
          </div>

          <DialogFooter>
            <Button onClick={handleAddExperience}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
