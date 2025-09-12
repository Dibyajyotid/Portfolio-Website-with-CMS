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

// 🔹 Increment views of a blog (public)
router.get("/view/:slug", incrementViews);

// 🔹 Update a single field of a blog (protected)
router.put("/update/:blogId/:field", protectRoute, updateBlogField);

// 🔹 Like a blog (protected)
router.put("/like/:blogId", protectRoute, likeBlog);

// 🔹 Delete a blog (protected)
router.delete("/:blogId", protectRoute, deleteBlog);

export default router;
