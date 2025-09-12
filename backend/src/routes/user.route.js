import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import {
  addExperience,
  addSkill,
  deleteExperience,
  deleteSkill,
  getUserProfile,
  updateProfilePicture,
  updateUserField,
} from "../controllers/user.controller.js";

const router = express.Router();

// Get user profile (no authentication needed if single-user portfolio)
router.get("/profile", getUserProfile);

router.patch("/update/profilePicture", protectRoute, updateProfilePicture);

// Update any single field (protected)
router.patch("/update/:field", protectRoute, updateUserField);

// Add experience
router.post("/experience", protectRoute, addExperience);

// Delete experience
router.delete("/experience/:expId", protectRoute, deleteExperience);

// Add skill
router.post("/skills", protectRoute, addSkill);

// Delete skill
router.delete("/skills/:skillId", protectRoute, deleteSkill);

export default router;
