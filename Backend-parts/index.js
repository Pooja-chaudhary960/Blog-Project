
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";

import { connectDB } from "./config/connectionDB.js";
import userRoutes from "./routes/userRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images

app.use(
  "/uploads",
  express.static(path.resolve("uploads"))
);

connectDB();

app.get("/", (req, res) => {
  res.send("Hello from backend");
});

app.use("/api/user", userRoutes);
app.use("/api/blog", blogRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
