import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";

import authRoutes from "./routes/auth.route.js";
import myProfileRoutes from "./routes/user.route.js";
import { connectDB } from "./lib/db.js";
import projectRoutes from "./routes/project.route.js";
import blogRoutes from "./routes/blog.route.js";

dotenv.config();

const app = express();
const PORT = 5000;

const allowedOrigins = [
  "https://portfolio-website-with-cms.vercel.app",
  "http://localhost:3000", // Next.js dev server
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

console.log("Client URL:", process.env.CLIENT_URL); // debugging log

app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));

app.use("/api/user", myProfileRoutes);
app.use("/api/user/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/blogs", blogRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  connectDB();
});
