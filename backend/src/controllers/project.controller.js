import Project from "../models/project.model.js";
import cloudinary from "../lib/cloudinary.js";

// Create Project
export const createProject = async (req, res) => {
  const { title, description, coverImage, tags, liveLink, sourceCodeLink } =
    req.body;

  try {
    if (
      !title ||
      !description ||
      !coverImage ||
      !tags ||
      !liveLink ||
      !sourceCodeLink
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Upload cover image to Cloudinary
    const uploadResponse = await cloudinary.uploader.upload(coverImage, {
      folder: "portifolio_with_CMS/users/projects/coverImages",
    });

    const newProject = new Project({
      title,
      description,
      coverImage: {
        url: uploadResponse.secure_url,
        public_id: uploadResponse.public_id,
      },
      tags,
      liveLink,
      sourceCodeLink,
      userId: req.user._id, // from protectRoute
    });

    await newProject.save();

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project: newProject,
    });
  } catch (error) {
    console.error("Error in creating project:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update a single field of a project
// Update a single field of a project
export const updateProjectField = async (req, res) => {
  const { projectId, field } = req.params;
  const value = req.body[field];

  try {
    // Handle coverImage separately
    if (field === "coverImage") {
      const project = await Project.findOne({
        _id: projectId,
        userId: req.user._id,
      });

      if (!project) {
        return res.status(404).json({
          success: false,
          message: "Project not found or not authorized",
        });
      }

      if (!value) {
        return res
          .status(400)
          .json({ success: false, message: "Cover image is required" });
      }

      // Delete old cover image if exists
      if (project.coverImage?.public_id) {
        await cloudinary.uploader.destroy(project.coverImage.public_id);
      }

      // Upload new image
      const uploadResponse = await cloudinary.uploader.upload(value, {
        folder: "portifolio_with_CMS/users/projects/coverImages",
      });

      project.coverImage = {
        url: uploadResponse.secure_url,
        public_id: uploadResponse.public_id,
      };

      await project.save();

      return res.json({
        success: true,
        message: "Project updated successfully",
        updatedProject: project,
      });
    }

    // For other fields, use findByIdAndUpdate
    const allowedFields = [
      "title",
      "description",
      "tags",
      "liveLink",
      "sourceCodeLink",
    ];
    if (!allowedFields.includes(field)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid field name" });
    }

    const updatedProject = await Project.findOneAndUpdate(
      { _id: projectId, userId: req.user._id },
      { [field]: value },
      { new: true }
    );

    if (!updatedProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found or not authorized",
      });
    }

    res.json({
      success: true,
      message: "Project updated successfully",
      updatedProject,
    });
  } catch (error) {
    console.error("Error in updating project:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Delete project
export const deleteProject = async (req, res) => {
  const { projectId } = req.params;

  try {
    const project = await Project.findOne({
      _id: projectId,
      userId: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found or not authorized",
      });
    }

    // Delete cover image from Cloudinary
    if (project.coverImage?.public_id) {
      await cloudinary.uploader.destroy(project.coverImage.public_id);
    }

    await project.deleteOne();

    res.json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error("Error in deleting project:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
