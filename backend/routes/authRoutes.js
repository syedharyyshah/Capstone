import express from "express";
import { loginUser, registerUser } from "../controllers/authController.js";

const router = express.Router();

// Debug middleware
router.use((req, res, next) => {
  console.log(`Auth route hit: ${req.method} ${req.path}`);
  next();
});

// Register/Signup
router.post("/register", registerUser);
router.post("/signup", registerUser);

// Login
router.post("/login", loginUser);

export default router;
