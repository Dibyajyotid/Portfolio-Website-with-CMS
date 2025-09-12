import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: {
      url: { type: String, default: "" },
      public_id: { type: String, default: "" },
    },
    tags: { type: [String], default: [] },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    slug: { type: String, required: true, unique: true },

    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// 🔹 Helper to generate slug
function generateSlug(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\s\W-]+/g, "-"); // replace spaces & special chars with -
}

// 🔹 Pre-save hook to auto-generate slug if not provided
blogSchema.pre("validate", function (next) {
  if (!this.slug && this.title) {
    this.slug = generateSlug(this.title);
  }
  next();
});

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;
