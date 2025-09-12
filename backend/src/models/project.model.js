import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    coverImage: {
      url: { type: String, default: "" },
      public_id: { type: String, default: "" },
    },

    tags: {
      type: [String],
      default: [],
    },

    liveLink: {
      type: String,
      default: "",
    },

    sourceCodeLink: {
      type: String,
      default: "",
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);
export default Project;
