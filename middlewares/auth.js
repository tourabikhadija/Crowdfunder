import jwt from "jsonwebtoken";
import User from "../models/user.js";

// Middleware للتحقق من التوكن
export const authMiddleware = async (req, res, next) => {
  try {
    // نشوفو التوكن فال headers
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    // نتحققو من صحة التوكن
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // نجيب المستخدم من DB ونخليه ف req.user
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = { id: user._id, role: user.role };
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized: " + error.message });
  }
};

// Middleware لتقييد ال routes حسب الدور
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden: Insufficient role" });
    }
    next();
  };
};