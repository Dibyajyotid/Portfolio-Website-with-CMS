import Blog from "../models/blog.model.js";
import Project from "../models/project.model.js";
import User from "../models/user.model.js";
import cloudinary from "../lib/cloudinary.js";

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

    // prevent browser from caching
    res.setHeader(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, proxy-revalidate"
    );
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");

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

//update heading
export const updateHeading = async (req, res) => {
  try {
    const { heading } = req.body;
    const userId = req.user._id;
    if (!heading)
      return res.status(400).json({ message: "Heading is required" });

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: { heading } },
      { new: true }
    );

    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

//update about
export const updateAbout = async (req, res) => {
  try {
    const { about } = req.body;
    const userId = req.user._id;
    if (!about) return res.status(400).json({ message: "About is required" });

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: { about } },
      { new: true }
    );

    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

//update experience
export const updateExperience = async (req, res) => {
  try {
    const { experience } = req.body;
    const userId = req.user._id;
    if (experience == null)
      return res.status(400).json({ message: "Experience is required" });

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: { experience } },
      { new: true }
    );

    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

//update phone number
export const updatePhoneNumber = async (req, res) => {
  try {
    const { phoneNumber } = req.body;
    const userId = req.user._id;
    if (!phoneNumber)
      return res.status(400).json({ message: "Phone number is required" });

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: { phoneNumber } },
      { new: true }
    );

    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

//update linkedin
export const updateLinkedIn = async (req, res) => {
  try {
    const userId = req.user._id;
    const { linkedin } = req.body;
    if (!linkedin)
      return res.status(400).json({ message: "LinkedIn URL is required" });

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: { linkedin } },
      { new: true }
    );

    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

//update github
export const updateGitHub = async (req, res) => {
  try {
    const userId = req.user._id;
    const { github } = req.body;
    if (!github)
      return res.status(400).json({ message: "GitHub URL is required" });

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: { github } },
      { new: true }
    );

    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
