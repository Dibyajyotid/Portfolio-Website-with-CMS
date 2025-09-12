import User from "../models/user.model.js";
import Project from "../models/project.model.js";
import Blog from "../models/blog.model.js";
import cloudinary from "../lib/cloudinary.js";

// Get user profile along with projects and blogs
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findOne().select("-password"); // hide password
    if (!user) return res.status(404).json({ message: "User not found" });

    const projects = await Project.find({ userId: user._id }).sort({
      createdAt: -1,
    });
    const blogs = await Blog.find({ author: user._id }).sort({ createdAt: -1 });

    res.setHeader(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, proxy-revalidate"
    );
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");

    res.status(200).json({ success: true, user, projects, blogs });
  } catch (error) {
    console.error("Error in getUserProfile:", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// Generic update user field
// Update a single user field (excluding arrays like skills and experience)
export const updateUserField = async (req, res) => {
  try {
    const { field } = req.params;
    const value = req.body[field];
    const userId = req.user._id;

    // List of allowed fields to update
    const allowedFields = [
      "heading",
      "about",
      "phoneNumber",
      "linkedin",
      "github",
    ];

    if (!allowedFields.includes(field)) {
      return res.status(400).json({
        success: false,
        message: `Field "${field}" cannot be updated via this route.`,
      });
    }

    if (value === undefined || value === null) {
      return res
        .status(400)
        .json({ message: `Value for "${field}" is required` });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: { [field]: value } },
      { new: true }
    ).select("-password");

    res.status(200).json({
      success: true,
      message: `${field} updated successfully`,
      user: updatedUser,
    });
  } catch (err) {
    console.error("Error updating user field:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update profile picture
export const updateProfilePicture = async (req, res) => {
  try {
    const { profilePicture } = req.body;
    const userId = req.user._id;

    if (!profilePicture) {
      return res.status(400).json({ message: "Profile picture is required" });
    }

    // Fetch the user to delete old avatar if exists
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Delete old profile picture from Cloudinary
    if (user.profilePicture?.public_id) {
      await cloudinary.uploader.destroy(user.profilePicture.public_id);
    }

    // Upload new profile picture
    const uploadResponse = await cloudinary.uploader.upload(profilePicture, {
      folder: "portfolio_with_CMS/users/profilePictures",
    });

    // Update user with new profile picture
    user.profilePicture = {
      url: uploadResponse.secure_url,
      public_id: uploadResponse.public_id,
    };

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile picture updated successfully",
      user: user,
    });
  } catch (err) {
    console.error("Error updating avatar:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Add a new experience entry
export const addExperience = async (req, res) => {
  try {
    const userId = req.user._id;
    const experienceEntry = req.body; // should include type, organization, title, etc.

    if (
      !experienceEntry ||
      !experienceEntry.type ||
      !experienceEntry.organization
    ) {
      return res
        .status(400)
        .json({ message: "Experience type and organization are required" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $push: { experience: experienceEntry } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Experience added successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("Error adding experience:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Delete an experience entry
export const deleteExperience = async (req, res) => {
  try {
    const userId = req.user._id;
    const { expId } = req.params; // experience entry _id

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $pull: { experience: { _id: expId } } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Experience removed successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("Error deleting experience:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Add a new skill
export const addSkill = async (req, res) => {
  try {
    const userId = req.user._id;
    const skill = req.body; // { title, description, technologies }

    if (!skill || !skill.title || !skill.description) {
      return res
        .status(400)
        .json({ message: "Skill title and description are required" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $push: { skills: skill } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Skill added successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("Error adding skill:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Delete a skill
export const deleteSkill = async (req, res) => {
  try {
    const userId = req.user._id;
    const { skillId } = req.params;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $pull: { skills: { _id: skillId } } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Skill removed successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("Error deleting skill:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
