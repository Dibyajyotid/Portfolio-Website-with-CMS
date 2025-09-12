import express from "express";
import {
  createProject,
  updateProjectField,
  deleteProject,
} from "../controllers/project.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";


const router = express.Router();

// Create a new project
router.post("/", protectRoute, createProject);

// Update a single field of a project
router.put("/update/:projectId/:field", protectRoute, updateProjectField);

// Delete a project
router.delete("/:projectId", protectRoute , deleteProject);

export default router;
