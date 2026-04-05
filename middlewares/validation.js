import { body, param, validationResult } from "express-validator";
import mongoose from "mongoose";

// ===== USER =====
export const registerValidation = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Invalid email"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];

// ===== PROJET =====
export const projetValidation = [
  body("title").notEmpty().withMessage("Title is required"),
  body("description").notEmpty().withMessage("Description is required"),
  body("capital").isFloat({ gt: 0 }).withMessage("Capital must be greater than 0"),
  body("maxInvestmentPercentage").isFloat({ gt: 0, lt: 101 }).withMessage("Max % must be 1-100"),
  body("initialInvestment").isFloat({ min: 0 }).withMessage("Initial investment must be >=0"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];

// ===== INVESTMENT =====
export const investmentValidation = [
  body("projetId").custom(value => mongoose.Types.ObjectId.isValid(value)).withMessage("Invalid project ID"),
  body("amount").isFloat({ gt: 0 }).withMessage("Amount must be greater than 0"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];