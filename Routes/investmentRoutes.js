import express from "express";
import { investInProject, getMyInvestments, getInvestmentDetails } from "../controllers/InvestmentController.js";
import { investmentValidation } from "../middlewares/validation.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = express.Router();

// all investment routes need auth
router.post("/invest", authMiddleware, investmentValidation, investInProject);
router.get("/my-investments", authMiddleware, getMyInvestments);
router.get("/my-investments/:projetId", authMiddleware, getInvestmentDetails);

export default router;