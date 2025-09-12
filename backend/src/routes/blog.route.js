import express from "express";
import {
  createBlog,
  updateBlogField,
  deleteBlog,
  incrementViews,
  likeBlog,
} from "../controllers/blog.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = express.Router();

// 🔹 Create a new blog (protected)
router.post("/", protectRoute, createBlog);

// 🔹 Update a single field of a blog (protected)
router.put("/update/:blogId/:field", protectRoute, updateBlogField);

// 🔹 Delete a blog (protected)
router.delete("/:blogId", protectRoute, deleteBlog);

// 🔹 Increment views of a blog (public)
router.get("/view/:slug", incrementViews);

// 🔹 Like a blog (protected)
router.put("/like/:blogId", protectRoute, likeBlog);

export default router;
