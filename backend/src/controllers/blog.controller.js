import Blog from "../models/blog.model.js";
import cloudinary from "../lib/cloudinary.js";

// Create Blog
export const createBlog = async (req, res) => {
  const { title, content, coverImage, tags } = req.body;

  try {
    if (!title || !content || !coverImage) {
      return res
        .status(400)
        .json({ message: "Title, content, and cover image are required" });
    }

    // Upload cover image to Cloudinary
    const uploadResponse = await cloudinary.uploader.upload(coverImage, {
      folder: "portfolio_with_CMS/users/blogs/coverImages",
    });

    const newBlog = new Blog({
      title,
      content,
      coverImage: {
        url: uploadResponse.secure_url,
        public_id: uploadResponse.public_id,
      },
      tags: tags || [],
      author: req.user._id,
    });

    await newBlog.save();

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog: newBlog,
    });
  } catch (error) {
    console.error("Error in creating blog:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update a single blog field
export const updateBlogField = async (req, res) => {
  const { blogId, field } = req.params;
  const value = req.body[field];

  try {
    const blog = await Blog.findOne({ _id: blogId, author: req.user._id });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found or not authorized",
      });
    }

    if (!(field in blog.toObject())) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid field name" });
    }

    // Handle coverImage upload separately
    if (field === "coverImage") {
      if (blog.coverImage?.public_id) {
        await cloudinary.uploader.destroy(blog.coverImage.public_id);
      }
      const uploadResponse = await cloudinary.uploader.upload(value, {
        folder: "portfolio_with_CMS/users/blogs/coverImages",
      });
      blog.coverImage = {
        url: uploadResponse.secure_url,
        public_id: uploadResponse.public_id,
      };
    } else {
      blog[field] = value;
    }

    await blog.save();

    res.json({
      success: true,
      message: "Blog updated successfully",
      updatedBlog: blog,
    });
  } catch (error) {
    console.error("Error in updating blog:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Delete Blog
export const deleteBlog = async (req, res) => {
  const { blogId } = req.params;

  try {
    const blog = await Blog.findOne({ _id: blogId, author: req.user._id });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found or not authorized",
      });
    }

    // Remove cover image from Cloudinary
    if (blog.coverImage?.public_id) {
      await cloudinary.uploader.destroy(blog.coverImage.public_id);
    }

    await Blog.findByIdAndDelete(blogId);

    res.json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.error("Error in deleting blog:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Increment views
export const incrementViews = async (req, res) => {
  const { slug } = req.params;

  try {
    const blog = await Blog.findOneAndUpdate(
      { slug },
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!blog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }

    res.json({ success: true, blog });
  } catch (error) {
    console.error("Error in incrementing views:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Like a blog
export const likeBlog = async (req, res) => {
  const { blogId } = req.params;

  try {
    const blog = await Blog.findByIdAndUpdate(
      blogId,
      { $inc: { likes: 1 } },
      { new: true }
    );

    if (!blog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }

    res.json({ success: true, blog });
  } catch (error) {
    console.error("Error in liking blog:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// get a blog
export const getBlogById = async (req, res) => {
  const { blogId } = req.params;
  try {
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }
    res.json({ success: true, blog });
  } catch (error) {
    console.error("Error in fetching blog:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
