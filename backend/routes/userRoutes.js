import express from "express";
import {
  getUserProfile,
  updateUserProfile,
  uploadProfileImage,
} from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

// Get user profile
router.get("/:id", protect, getUserProfile);

// Update profile details
router.put("/", protect, updateUserProfile);

// Upload profile image
router.put("/upload", protect, upload.single("image"), uploadProfileImage);

export default router;
