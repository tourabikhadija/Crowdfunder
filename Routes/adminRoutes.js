import express from "express";
import { getAllUsers, getAllProjects } from "../controllers/AdminController.js";
import { authMiddleware, authorizeRoles } from "../middlewares/auth.js";

const router = express.Router();

// Only admin
router.get("/users", authMiddleware, authorizeRoles("admin"), getAllUsers);
router.get("/projects", authMiddleware, authorizeRoles("admin"), getAllProjects);

export default router;