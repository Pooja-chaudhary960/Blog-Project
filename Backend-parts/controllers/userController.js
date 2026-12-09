
import userModel from "../models/UserModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const registerUser = async (req, res) => {
  try {
    console.log("Register Content-Type:", req.headers["content-type"]);
    console.log("Register Request Body:", req.body);

    // Get form data
    const { name, email, password } = req.body || {};

    // Check required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
        success: false
      });
    }

    // Check uploaded image
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload an image",
        success: false
      });
    }

    // Check existing user
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
        success: false
      });
    }

    // Get uploaded image filename
    const image_filename = req.file.filename;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
      image: image_filename
    });

    // Save user in MongoDB
    await newUser.save();

    // Remove password from response
    const { password: userPassword, ...userData } =
      newUser.toObject();

    return res.status(201).json({
      message: "User registered successfully",
      success: true,
      user: userData
    });

  } catch (error) {
    console.log("Register Error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
      success: false
    });
  }
};


export const loginUser = async (req, res) => {
  try {
    console.log("Login Content-Type:", req.headers["content-type"]);
    console.log("Login Request Body:", req.body);

    // Get login data
    const { email, password } = req.body || {};

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
        success: false
      });
    }

    // Find user by email
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
        success: false
      });
    }

    // Check JWT secret
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing in .env file");
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Remove password from user response
    const { password: userPassword, ...userData } =
      user.toObject();

    return res.status(200).json({
      message: "Login successful",
      success: true,
      token,
      user: userData
    });

  } catch (error) {
    console.log("Login Error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
      success: false
    });
  }
};
