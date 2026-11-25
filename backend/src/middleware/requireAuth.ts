import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies?.admin_token;

  if (!token) {
    res.status(401).json({
      message: "Not Authenticated",
    });
    return;
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    res.status(500).json({
      message: "JWT Secret is not defined",
    });
    return;
  }

  try {
    const decoded = jwt.verify(token, jwtSecret, {
      algorithms: ["HS256"],
    });

    if (typeof decoded === "string" || decoded.role !== "admin") {
      res.status(403).json({
        message: "Forbidden",
      });
      return;
    }
    //If successful
    next();
  } catch {
    res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};
