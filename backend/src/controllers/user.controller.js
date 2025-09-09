import Blog from "../models/blog.model.js";
import Project from "../models/project.model.js";
import User from "../models/user.model.js";

// update avatar
export const updateAvatar = async (req, res) => {
  try {
    const { profilePicture } = req.body;
    const userId = req.user._id;

    if (!profilePicture)
      return res.status(400).json({ message: "Avatar is required" });

    const uploadResponse = await cloudinary.uploader.upload(profilePicture, {
      folder: "portifolio_with_CMS/users/profilePictures",
    });

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profilePicture: uploadResponse.secure_url },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Profile picture updated",
      updatedUser,
    });
  } catch (error) {
    console.log("Error in update profile:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

//update about/bio
export const updateAbout = async (req, res) => {
  try {
    const { about } = req.body;
    const userId = req.user._id;
    if (!about)
      return res.status(400).json({ message: "About/Bio is required" });
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { about },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "About/Bio updated",
      updatedUser,
    });
  } catch (error) {
    console.log("Error in update about:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// update skills
export const updateSkills = async (req, res) => {
  try {
    const { skills } = req.body;
    const userId = req.user._id;
    if (!skills || !Array.isArray(skills) || skills.length === 0) {
      return res
        .status(400)
        .json({ message: "Skills must be a non-empty array" });
    }
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { skills },
      { new: true }
    );
    res.status(200).json({
      success: true,
      message: "Skills updated",
      updatedUser,
    });
  } catch (error) {
    console.log("Error in update skills:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// update social links
export const updateSocialLinks = async (req, res) => {
  try {
    const { socialLinks } = req.body;
    const userId = req.user._id;
    if (!socialLinks || typeof socialLinks !== "object") {
      return res
        .status(400)
        .json({ message: "Social links must be an object" });
    }
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { socialLinks },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Social links updated",
      updatedUser,
    });
  } catch (error) {
    console.log("Error in update social links:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// get user profile
export const getUserProfile = async (req, res) => {
  try {
    //fetching the first user that is me from the database
    const user = await User.findOne().select("-password"); // hide the password field
    const projects = await Project.find({ userId: user._id }).sort({
      createdAt: -1,
    }); // fetch all user projects and sort by creation date
    const blogs = await Blog.find({ author: user._id }).sort({ createdAt: -1 }); // fetch all user blogs and sort by creation date

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      success: true,
      user,
      projects,
      blogs,
    });
  } catch (error) {
    console.log("Error in get user profile:", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
