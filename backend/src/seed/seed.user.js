// seedUser.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "../models/user.model.js";

dotenv.config();

const seedMyProfile = async () => {
  console.log("mongo uri:", process.env.MONGO_URI);
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash("Dibyajyoti@358", 10);

    await User.create({
      fullName: "Dibyajyoti Das",
      email: "dibyajyotid358@gmail.com",
      password: hashedPassword,
      heading: "Passionate backend Developer",
      about:"I am a passionate backend developer with a strong foundation in building scalable and efficient web applications. I have hands-on experience with Node.js, Express, MongoDB, and PostgreSQL, and I enjoy creating clean and maintainable code. As a recent graduate, I am eager to contribute to projects where I can learn, grow, and make a meaningful impact in backend development.I am a fresher passionate about web development. I have experience with React, Next.js, Node.js, and modern UI frameworks like Tailwind CSS. I enjoy building clean and functional applications and am always eager to learn and explore new technologies to grow as a developer.",
      phoneNumber: 6002541430,
      skills: [
        {
          title: "Frontend Development",
          description: "Creating responsive and user-friendly web interfaces using modern frontend technologies.",
          technologies: ["React", "Next.js", "Tailwind CSS", "JavaScript", "typescript", "HTML", "CSS","shadcn/ui" ],
        },
        {
          title: "Backend Development",
          description: "Building robust server-side applications and APIs to power web applications.",
          technologies: ["Node.js", "Express", "Go"],
        },

        {
          title: "Database Management",
          description: "Designing and optimizing database structures for efficient data storage and retrieval.",
          technologies: ["MongoDB", "PostgreSQL", "MySQL"],
        }
      ],

      linkedin: "https://www.linkedin.com/in/dibyajyoti-das-2332a5260/",
      github: "https://github.com/Dibyajyotid",
    });

    console.log("✅ Admin user created");
    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Error seeding admin user:", err);
    mongoose.connection.close();
  }
};

seedMyProfile();
