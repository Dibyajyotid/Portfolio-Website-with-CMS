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
}

export type UserContextType = {
  user: User | null;
  projects: any[];
  blogs: any[];
  loading: boolean;
}
