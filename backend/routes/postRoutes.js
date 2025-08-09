import express from "express";
import {
  createPost,
  deletePost,
  likePost,
  dislikePost,
  sharePost,
} from "../controllers/postController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

// Create post with optional image
router.post("/", protect, upload.single("image"), createPost);

// Delete post
router.delete("/:id", protect, deletePost);

// Like post
router.put("/:id/like", protect, likePost);

// Dislike post
router.put("/:id/dislike", protect, dislikePost);

// Share post
router.put("/:id/share", protect, sharePost);

export default router;
