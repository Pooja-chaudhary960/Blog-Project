import express from "express";
import { upload } from "../middlewares/multer.js";
import { registerUser } from "../controllers/userController.js";
import { loginUser } from "../controllers/userController.js";

const router = express.Router();

router.post("/register",upload.single("image"), registerUser);
router.post("/login",loginUser);

export default router;