// src/types/user.ts
export type Skill = {
  title: string;
  description: string;
  technologies: string[];
  _id: string;
};

export type NewSkill = Omit<Skill, "_id">;

export type Experience = {
  _id: string;
  type: "internship" | "full-time-job";
  organization: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string | null;
  isCurrentlyWorking: boolean;
};

export type ProfilePicture = {
  url: string;
  public_id: string;
};

export type User = {
  _id: string;
  fullName: string;
  email: string;
  heading: string;
  about: string;
  profilePicture: ProfilePicture;
  phoneNumber: number;
  experience: Experience[];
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
  projects: Project[];
  blogs: Blog[];
};

export type UserContextType = {
  user: User | null;
  projects: Project[];
  blogs: Blog[];
  loading: boolean;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;

  // User profile management functions
  updateUserField: <K extends keyof User>(
    field: K,
    value: User[K]
  ) => Promise<boolean>;
  updateAvatar: (avatarData: string) => Promise<boolean>;

  // Experience management functions
  addExperience: (experienceData: Partial<Experience>) => Promise<boolean>;
  deleteExperience: (expId: string) => Promise<void>;

  // Skills management functions
  addSkill: (skillData: NewSkill) => Promise<boolean>;
  deleteSkill: (skillId: string) => Promise<void>;

  // Project management functions
  addProject: (projectData: Partial<Project>) => Promise<boolean>;
  updateProjectField: <K extends keyof Project>(
    projectId: string,
    field: K,
    value: Project[K]
  ) => Promise<boolean>;
  deleteProject: (projectId: string) => Promise<void>;

  // Blog management functions
  addBlog: (blogData: NewBlog) => Promise<boolean>;
  updateBlogField: <K extends keyof Blog>(
    blogId: string,
    field: K,
    value: Blog[K]
  ) => Promise<boolean>;
  deleteBlog: (blogId: string) => Promise<void>;
};

export type EditableFields = Pick<
  User,
  "heading" | "about" | "phoneNumber" | "linkedin" | "github"
>;

export type Project = {
  _id: string;
  title: string;
  description: string;
  coverImage: {
    url: string;
    public_id: string;
  };
  tags: string[];
  liveLink: string;
  sourceCodeLink: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type Blog = {
  _id: string;
  title: string;
  content: string;
  coverImage: {
    url: string;
    public_id: string;
  };
  tags: string[];
  author: string;
  slug: string;
  views: number;
  likes: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type NewBlog = {
  title: string;
  content: string;
  coverImage: string; // base64 string to upload
  tags?: string[];
};
