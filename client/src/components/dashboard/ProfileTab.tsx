// "use client";

// import { motion } from "framer-motion";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { useUser } from "@/context/UserContext";
// import {
//   Mail,
//   Phone,
//   Github,
//   Linkedin,
//   Calendar,
//   Edit3,
//   Code2,
//   Camera,
//   Plus,
//   Trash2,
//   X,
// } from "lucide-react";
// import { Badge } from "../ui/badge";
// import React, { useState } from "react";
// import { User, EditableFields, Skill } from "@/types/user";

// export default function ProfileTab() {
//   const { user, updateUserField, updateAvatar } = useUser();
//   const [isEditing, setIsEditing] = useState<keyof EditableFields | null>(null); // track which field is editing
//   const [formData, setFormData] = useState<Partial<User>>({});
//   const [selectedImg, setSelectedImg] = useState<string | null>(null);
//   const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
//   const [isEditingSkill, setIsEditingSkill] = useState<string | null>(null);
//   const [newTech, setNewTech] = useState("");

//   if (!user) {
//     return (
//       <div className="flex justify-center items-center min-h-[400px]">
//         <div className="animate-pulse flex flex-col items-center">
//           <div className="rounded-full bg-muted h-24 w-24 mb-4"></div>
//           <div className="h-6 bg-muted rounded w-48 mb-2"></div>
//           <div className="h-4 bg-muted rounded w-32"></div>
//         </div>
//       </div>
//     );
//   }

//   // Handle text field update
//   const handleSave = async <K extends keyof User>(field: K) => {
//     await updateUserField(field, formData[field] as User[K]);
//     setIsEditing(null);
//   };

//   // Handle profile picture update
//   const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = async () => {
//       if (typeof reader.result === "string") {
//         const base64Image = reader.result as string;
//         setSelectedImg(base64Image);
//         await updateAvatar(base64Image);
//       }
//     };
//     reader.readAsDataURL(file);
//   };

//   // Handle skill editing
//   const startEditingSkill = (skill: Skill) => {
//     setEditingSkill({ ...skill });
//     setIsEditingSkill(skill._id || "new");
//   };

//   const cancelEditingSkill = () => {
//     setEditingSkill(null);
//     setIsEditingSkill(null);
//     setNewTech("");
//   };

//   const saveSkill = async () => {
//     if (!editingSkill) return;

//     // Update the skills array
//     const updatedSkills = user.skills?.map((skill) =>
//       skill._id === editingSkill._id ? editingSkill : skill
//     ) || [editingSkill];

//     await updateUserField("skills", updatedSkills);
//     setEditingSkill(null);
//     setIsEditingSkill(null);
//     setNewTech("");
//   };

//   const addNewSkill = () => {
//     const newSkill: Skill = {
//       _id: `new-${Date.now()}`,
//       title: "New Skill",
//       description: "Skill description",
//       technologies: [],
//     };
//     setEditingSkill(newSkill);
//     setIsEditingSkill(newSkill._id);
//   };

//   const deleteSkill = async (skillId: string) => {
//     const updatedSkills =
//       user.skills?.filter((skill) => skill._id !== skillId) || [];
//     await updateUserField("skills", updatedSkills);
//   };

//   const addTechnology = () => {
//     if (!newTech.trim() || !editingSkill) return;

//     setEditingSkill({
//       ...editingSkill,
//       technologies: [...editingSkill.technologies, newTech.trim()],
//     });
//     setNewTech("");
//   };

//   const removeTechnology = (techIndex: number) => {
//     if (!editingSkill) return;

//     setEditingSkill({
//       ...editingSkill,
//       technologies: editingSkill.technologies.filter((_, i) => i !== techIndex),
//     });
//   };

//   return (
//     <motion.div
//       key="profile"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5, ease: "easeOut" }}
//       className="max-w-4xl mx-auto space-y-6"
//     >
//       {/* Profile Card */}
//       <Card className="p-6 md:p-8 bg-card/80 backdrop-blur-sm border border-border/50 shadow-xl rounded-2xl overflow-hidden">
//         <CardContent className="flex flex-col md:flex-row md:items-start md:space-x-8 p-0">
//           {/* Avatar Section */}
//           <motion.div
//             initial={{ scale: 0.9 }}
//             animate={{ scale: 1 }}
//             transition={{ delay: 0.1, duration: 0.4 }}
//             className="flex flex-col items-center md:items-start mb-6 md:mb-0"
//           >
//             <div className="relative group">
//               <Avatar className="h-28 w-28 border-4 border-background shadow-lg ring-2 ring-primary/20">
//                 <AvatarImage
//                   src={selectedImg || user.profilePicture}
//                   alt={user.fullName}
//                 />
//                 <AvatarFallback className="text-lg bg-gradient-to-r from-primary to-primary/70 text-primary-foreground">
//                   {user.fullName.charAt(0)}
//                 </AvatarFallback>
//               </Avatar>

//               {/* Upload overlay */}
//               <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 rounded-full cursor-pointer transition">
//                 <Camera className="h-6 w-6 text-white" />
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={handleAvatarChange}
//                   className="hidden"
//                 />
//               </label>
//             </div>
//           </motion.div>

//           {/* Details Section */}
//           <div className="flex-1 space-y-6">
//             {/* Name + Heading */}
//             <motion.div
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2, duration: 0.4 }}
//               className="space-y-1"
//             >
//               <h2 className="text-3xl font-bold">{user.fullName}</h2>
//               {isEditing === "heading" ? (
//                 <div className="flex gap-2">
//                   <input
//                     value={formData.heading ?? user.heading}
//                     onChange={(e) =>
//                       setFormData({ ...formData, heading: e.target.value })
//                     }
//                     className="border rounded px-2 py-1 text-sm"
//                   />
//                   <Button size="sm" onClick={() => handleSave("heading")}>
//                     Save
//                   </Button>
//                   <Button
//                     size="sm"
//                     variant="outline"
//                     onClick={() => setIsEditing(null)}
//                   >
//                     Cancel
//                   </Button>
//                 </div>
//               ) : (
//                 <p className="text-primary text-lg flex items-center gap-2">
//                   {user.heading}
//                   <Edit3
//                     className="h-4 w-4 cursor-pointer"
//                     onClick={() => setIsEditing("heading")}
//                   />
//                 </p>
//               )}
//             </motion.div>

//             {/* About */}
//             <motion.div>
//               <h3 className="text-sm font-semibold uppercase mb-2">About</h3>
//               {isEditing === "about" ? (
//                 <div className="flex flex-col gap-2">
//                   <textarea
//                     rows={3}
//                     value={formData.about ?? user.about}
//                     onChange={(e) =>
//                       setFormData({ ...formData, about: e.target.value })
//                     }
//                     className="border rounded px-2 py-1 text-sm"
//                   />
//                   <Button size="sm" onClick={() => handleSave("about")}>
//                     Save
//                   </Button>
//                   <Button
//                     size="sm"
//                     variant="outline"
//                     onClick={() => setIsEditing(null)}
//                   >
//                     Cancel
//                   </Button>
//                 </div>
//               ) : (
//                 <p className="text-foreground/80 leading-relaxed flex gap-2">
//                   {user.about}
//                   <Edit3
//                     className="h-4 w-4 cursor-pointer"
//                     onClick={() => setIsEditing("about")}
//                   />
//                 </p>
//               )}
//             </motion.div>

//             {/* Contact Info */}
//             <motion.div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//               <h3 className="text-sm font-semibold uppercase col-span-full">
//                 Contact
//               </h3>
//               <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
//                 <Mail className="h-4 w-4 text-primary" />
//                 <span>{user.email}</span>
//               </div>
//               <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
//                 <Phone className="h-4 w-4 text-primary" />
//                 {isEditing === "phoneNumber" ? (
//                   <input
//                     value={formData.phoneNumber ?? user.phoneNumber}
//                     onChange={(e) =>
//                       setFormData({
//                         ...formData,
//                         phoneNumber: Number(e.target.value),
//                       })
//                     }
//                     className="border rounded px-2 py-1 text-sm"
//                   />
//                 ) : (
//                   <span>{user.phoneNumber}</span>
//                 )}
//                 <Edit3
//                   className="h-4 w-4 cursor-pointer ml-auto"
//                   onClick={() => setIsEditing("phoneNumber")}
//                 />
//               </div>
//             </motion.div>

//             {/* Social Links */}
//             <motion.div>
//               <h3 className="text-sm font-semibold uppercase mb-3">Connect</h3>
//               <div className="flex gap-3">
//                 <Button asChild variant="outline" size="sm">
//                   <a href={user.github} target="_blank">
//                     <Github className="h-4 w-4" /> GitHub
//                   </a>
//                 </Button>
//                 <Button asChild variant="outline" size="sm">
//                   <a href={user.linkedin} target="_blank">
//                     <Linkedin className="h-4 w-4" /> LinkedIn
//                   </a>
//                 </Button>
//               </div>
//             </motion.div>

//             {/* Meta Info */}
//             <motion.div className="pt-6 border-t text-sm text-muted-foreground">
//               <div className="flex gap-4">
//                 <span>
//                   Joined {new Date(user.createdAt).toLocaleDateString()}
//                 </span>
//                 <span>
//                   Updated {new Date(user.updatedAt).toLocaleDateString()}
//                 </span>
//               </div>
//             </motion.div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Skills Section */}
//       <Card className="p-6 md:p-8 mt-5 bg-card/80 border border-border/50 rounded-2xl">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold">Skills</h2>
//           <Button size="sm" onClick={addNewSkill}>
//             <Plus className="h-4 w-4 mr-2" /> Add Skill
//           </Button>
//         </div>

//         {user.skills?.length ? (
//           <div className="grid sm:grid-cols-2 gap-6">
//             {user.skills.map((skill, index) => (
//               <motion.div
//                 key={skill._id || index}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1 }}
//               >
//                 <Card className="p-4 shadow-md">
//                   <CardContent className="space-y-3">
//                     {isEditingSkill === skill._id ? (
//                       <>
//                         <div className="flex gap-2">
//                           <input
//                             value={editingSkill?.title || ""}
//                             onChange={(e) =>
//                               setEditingSkill({
//                                 ...editingSkill!,
//                                 title: e.target.value,
//                               })
//                             }
//                             className="border rounded px-2 py-1 text-sm flex-1"
//                             placeholder="Skill title"
//                           />
//                         </div>
//                         <textarea
//                           rows={2}
//                           value={editingSkill?.description || ""}
//                           onChange={(e) =>
//                             setEditingSkill({
//                               ...editingSkill!,
//                               description: e.target.value,
//                             })
//                           }
//                           className="border rounded px-2 py-1 text-sm w-full"
//                           placeholder="Skill description"
//                         />
//                         <div className="space-y-2">
//                           <div className="flex gap-2">
//                             <input
//                               value={newTech}
//                               onChange={(e) => setNewTech(e.target.value)}
//                               className="border rounded px-2 py-1 text-sm flex-1"
//                               placeholder="Add technology"
//                               onKeyPress={(e) =>
//                                 e.key === "Enter" && addTechnology()
//                               }
//                             />
//                             <Button size="sm" onClick={addTechnology}>
//                               <Plus className="h-3 w-3" />
//                             </Button>
//                           </div>
//                           <div className="flex flex-wrap gap-2">
//                             {editingSkill?.technologies.map((tech, i) => (
//                               <Badge
//                                 key={i}
//                                 variant="secondary"
//                                 className="flex items-center gap-1"
//                               >
//                                 {tech}
//                                 <X
//                                   className="h-3 w-3 cursor-pointer"
//                                   onClick={() => removeTechnology(i)}
//                                 />
//                               </Badge>
//                             ))}
//                           </div>
//                         </div>
//                         <div className="flex gap-2 pt-2">
//                           <Button size="sm" onClick={saveSkill}>
//                             Save
//                           </Button>
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             onClick={cancelEditingSkill}
//                           >
//                             Cancel
//                           </Button>
//                           <Button
//                             size="sm"
//                             variant="destructive"
//                             className="ml-auto"
//                             onClick={() => deleteSkill(skill._id!)}
//                           >
//                             <Trash2 className="h-3 w-3" />
//                           </Button>
//                         </div>
//                       </>
//                     ) : (
//                       <>
//                         <div className="flex items-center gap-2">
//                           <Code2 className="h-5 w-5 text-primary" />
//                           <h3 className="text-lg font-semibold">
//                             {skill.title}
//                           </h3>
//                           <Edit3
//                             className="h-4 w-4 cursor-pointer ml-auto"
//                             onClick={() => startEditingSkill(skill)}
//                           />
//                         </div>
//                         <p className="text-sm text-muted-foreground">
//                           {skill.description}
//                         </p>
//                         <div className="flex flex-wrap gap-2">
//                           {skill.technologies.map((tech, i) => (
//                             <Badge key={i} variant="secondary">
//                               {tech}
//                             </Badge>
//                           ))}
//                         </div>
//                       </>
//                     )}
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-muted-foreground">No skills added yet.</p>
//         )}
//       </Card>
//     </motion.div>
//   );
// }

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
  X,
} from "lucide-react";
import { Badge } from "../ui/badge";
import React, { useState } from "react";
import { User, EditableFields, Skill } from "@/types/user";

export default function ProfileTab() {
  const { user, updateUserField, updateAvatar } = useUser();
  const [isEditing, setIsEditing] = useState<keyof EditableFields | null>(null);
  const [formData, setFormData] = useState<Partial<User>>({});
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [isEditingSkill, setIsEditingSkill] = useState<string | null>(null);
  const [newTech, setNewTech] = useState("");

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

  /** ------------------ Handlers ------------------ **/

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

  /** ------------------ Editable Field Component ------------------ **/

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
              <textarea
                rows={3}
                value={value as string}
                onChange={(e) =>
                  setFormData({ ...formData, [field]: e.target.value })
                }
                className="border rounded px-2 py-1 text-sm flex-1"
              />
            ) : (
              <input
                type="text"
                value={value as string}
                onChange={(e) =>
                  setFormData({ ...formData, [field]: e.target.value })
                }
                className="border rounded px-2 py-1 text-sm flex-1"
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

  /** ------------------ Skill Handlers ------------------ **/

  const startEditingSkill = (skill: Skill) => {
    setEditingSkill({ ...skill });
    setIsEditingSkill(skill._id || "new");
  };

  const cancelEditingSkill = () => {
    setEditingSkill(null);
    setIsEditingSkill(null);
    setNewTech("");
  };

  const saveSkill = async () => {
    if (!editingSkill) return;

    const updatedSkills = user.skills?.map((skill) =>
      skill._id === editingSkill._id ? editingSkill : skill
    ) || [editingSkill];

    await updateUserField("skills", updatedSkills);
    cancelEditingSkill();
  };

  const addNewSkill = () => {
    const newSkill: Skill = {
      _id: `new-${Date.now()}`,
      title: "New Skill",
      description: "Skill description",
      technologies: [],
    };
    startEditingSkill(newSkill);
  };

  const deleteSkill = async (skillId: string) => {
    const updatedSkills =
      user.skills?.filter((skill) => skill._id !== skillId) || [];
    await updateUserField("skills", updatedSkills);
  };

  const addTechnology = () => {
    if (!newTech.trim() || !editingSkill) return;
    setEditingSkill({
      ...editingSkill,
      technologies: [...editingSkill.technologies, newTech.trim()],
    });
    setNewTech("");
  };

  const removeTechnology = (techIndex: number) => {
    if (!editingSkill) return;
    setEditingSkill({
      ...editingSkill,
      technologies: editingSkill.technologies.filter((_, i) => i !== techIndex),
    });
  };

  /** ------------------ JSX ------------------ **/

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
                  src={selectedImg || user.profilePicture}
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
          <Button size="sm" onClick={addNewSkill}>
            <Plus className="h-4 w-4 mr-2" /> Add Skill
          </Button>
        </div>

        {user.skills?.length ? (
          <div className="grid sm:grid-cols-2 gap-6">
            {user.skills.map((skill, idx) => (
              <SkillCard
                key={skill._id || idx}
                skill={skill}
                editingSkill={editingSkill}
                isEditingSkill={isEditingSkill}
                startEditingSkill={startEditingSkill}
                cancelEditingSkill={cancelEditingSkill}
                saveSkill={saveSkill}
                deleteSkill={deleteSkill}
                newTech={newTech}
                setNewTech={setNewTech}
                addTechnology={addTechnology}
                removeTechnology={removeTechnology}
              />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No skills added yet.</p>
        )}
      </Card>
    </motion.div>
  );
}

/** ------------------ Skill Card Component ------------------ **/

interface SkillCardProps {
  skill: Skill;
  editingSkill: Skill | null;
  isEditingSkill: string | null;
  startEditingSkill: (skill: Skill) => void;
  cancelEditingSkill: () => void;
  saveSkill: () => void;
  deleteSkill: (id: string) => void;
  newTech: string;
  setNewTech: React.Dispatch<React.SetStateAction<string>>;
  addTechnology: () => void;
  removeTechnology: (index: number) => void;
}

const SkillCard = ({
  skill,
  editingSkill,
  isEditingSkill,
  startEditingSkill,
  cancelEditingSkill,
  saveSkill,
  deleteSkill,
  newTech,
  setNewTech,
  addTechnology,
  removeTechnology,
}: SkillCardProps) => {
  const isEditingCurrent = isEditingSkill === skill._id;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="p-4 shadow-md">
        <CardContent className="space-y-3">
          {isEditingCurrent ? (
            <>
              <input
                value={editingSkill?.title || ""}
                onChange={(e) =>
                  editingSkill && (editingSkill.title = e.target.value)
                }
                className="border rounded px-2 py-1 text-sm w-full"
              />
              <textarea
                rows={2}
                value={editingSkill?.description || ""}
                onChange={(e) =>
                  editingSkill && (editingSkill.description = e.target.value)
                }
                className="border rounded px-2 py-1 text-sm w-full"
              />
              <div className="flex gap-2">
                <input
                  value={newTech}
                  onChange={(e) => setNewTech(e.target.value)}
                  className="border rounded px-2 py-1 text-sm flex-1"
                  placeholder="Add technology"
                  onKeyPress={(e) => e.key === "Enter" && addTechnology()}
                />
                <Button size="sm" onClick={addTechnology}>
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {editingSkill?.technologies.map((tech, i) => (
                  <Badge
                    key={i}
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    {tech}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => removeTechnology(i)}
                    />
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" onClick={saveSkill}>
                  Save
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={cancelEditingSkill}
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  className="ml-auto"
                  onClick={() => deleteSkill(skill._id!)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">{skill.title}</h3>
                <Edit3
                  className="h-4 w-4 cursor-pointer ml-auto"
                  onClick={() => startEditingSkill(skill)}
                />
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
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};
