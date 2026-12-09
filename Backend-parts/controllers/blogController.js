import BlogModel from "../models/BlogModel.js";
import fs from "fs";
import path from "path";


export const allBlogs = async (req, res) => {
  try {
    const blogs = await BlogModel.find({}).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: blogs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching blogs",
      error: error.message,
    });
  }
};

export const createBlog = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    const image = req.file ? req.file.filename : null;

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const blog = await BlogModel.create({
      title,
      description,
      category,
      image,
      author: {
        id: req.user._id,
        name: req.user.name,
        image: req.user.image,
      },
    });

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      data: blog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating blog",
      error: error.message,
    });
  }
};


export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    const blog = await BlogModel.findById(id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    // Delete image from uploads folder
    if (blog.image) {
      // Remove uploads/ prefix and normalize Windows slashes
      const imageName = path.basename(
        blog.image.replace(/\\/g, "/")
      );

      const imagePath = path.join(
        process.cwd(),
        "uploads",
        imageName
      );

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    // Delete blog from database
    await BlogModel.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });

  } catch (error) {
    console.error("Delete Blog Error:", error);

    return res.status(500).json({
      success: false,
      message: "Error deleting blog",
      error: error.message,
    });
  }
};

export const singleBlog = async (req, res) => {
  try {
    const { id } = req.params;

    const blog = await BlogModel.findById(id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog fetched successfully",
      data: blog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching blog",
      error: error.message,
    });
  }
};

export const userBlogs = async (req, res) => {
  try {
    const blogs = await BlogModel.find({
      "author.id": req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "User blogs fetched successfully",
      data: blogs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching user blogs",
      error: error.message,
    });
  }
};
