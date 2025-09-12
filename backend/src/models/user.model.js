import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    heading: {
      type: String,
      default: "",
    },

    about: {
      type: String,
      default: "",
    },

    profilePicture: {
      url: {
        type: String,
        default: "",
      },

      public_id: {
        type: String,
        default: "",
      },
    },

    phoneNumber: {
      type: Number,
      default: null,
    },

    experience: {
      type: Number,
      default: 0,
    },

    skills: [
      {
        title: String,
        description: String,
        technologies: [String],
      },
    ],

    linkedin: {
      type: String,
      default: "",
    },

    github: {
      type: String,
      default: "",
    },
  },

  { timestamps: true }
);
const User = mongoose.model("User", userSchema);

export default User;
