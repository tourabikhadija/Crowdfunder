import express from "express";
import { creatProjet, getAllProjets, updateProjet, deleteProjet, closeProjet } from "../controllers/projetController.js";
import { projetValidation } from "../middlewares/validation.js";
import { authMiddleware, authorizeRoles } from "../middlewares/auth.js";

const router = express.Router();

// GET open projects - anyone logged in
router.get("/open", authMiddleware, getAllProjets);

// OWNER routes
router.post("/", authMiddleware, authorizeRoles("owner"), projetValidation, creatProjet);
router.put("/:id", authMiddleware, authorizeRoles("owner"), projetValidation, updateProjet);
router.delete("/:id", authMiddleware, authorizeRoles("owner"), deleteProjet);
router.post("/close/:id", authMiddleware, authorizeRoles("owner"), closeProjet);

export default router;