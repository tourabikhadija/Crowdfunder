import express from "express";
import { register, login, getProfile, updateProfile, addBalance } from "../controllers/userController.js";
import { registerValidation } from "../middlewares/validation.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = express.Router();

// PUBLIC
router.post("/register", registerValidation, register);
router.post("/login", login);

// PRIVATE (authenticated users)
router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);
router.post("/add-balance", authMiddleware, addBalance);

export default router;