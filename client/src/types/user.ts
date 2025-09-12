// src/types/user.ts
export type Skill = {
  title: string;
  description: string;
  technologies: string[];
  _id: string;
};

export type User = {
  _id: string;
  fullName: string;
  email: string;
  heading: string;
  about: string;
  profilePicture: string;
  phoneNumber: number;
  experience: number;
  skills: Skill[];
  linkedin: string;
  github: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type UserResponse = {
  success: boolean;
  user: User;
  projects: any[];
  blogs: any[];
};

export type UserContextType = {
  user: User | null;
  projects: Project[];
  blogs: any[];
  loading: boolean;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  updateUserField: <K extends keyof User>(
    field: K,
    value: User[K]
  ) => Promise<boolean>;
  updateAvatar: (avatarData: string) => Promise<boolean>;

  // Project management functions
  addProject: (projectData: Partial<Project>) => Promise<boolean>;
  updateProjectField: <K extends keyof Project>(
    projectId: string,
    field: K,
    value: Project[K]
  ) => Promise<boolean>;
  deleteProject: (projectId: string) => Promise<void>;
};

export type EditableFields = Pick<
  User,
  "heading" | "about" | "phoneNumber" | "linkedin" | "github"
>;

export type Project = {
  _id: string;
  title: string;
  description: string;
  coverImage: string;
  tags: string[];
  liveLink: string;
  sourceCodeLink: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};
