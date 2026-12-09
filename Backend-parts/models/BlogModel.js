
import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    image: {
      type: String,
      required: true
    },

    author: {
      id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserModel",
        required: true
      },

      name: {
        type: String,
        required: true
      },

      image: {
        type: String,
        required: true
      }
    }
  },
  { timestamps: true }
);

const BlogModel = mongoose.model("Blog", blogSchema);

export default BlogModel;
