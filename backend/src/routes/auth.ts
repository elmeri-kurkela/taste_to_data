import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/login", async (req, res) => {
  try {
    //Password input from frontend
    const { password } = req.body;
    if (typeof password !== "string" || !password) {
      res.status(400).json({ message: "Password required" });
      return;
    }

    const passwordHash = process.env.ADMIN_PASSWORD_HASH;
    const jwtSecret = process.env.JWT_SECRET;

    if (!passwordHash || !jwtSecret) {
      res.status(500).json({
        message: "Authentication Failed",
      });
      return;
    }

    //Check if password is correct, Returns true if correct
    const isValid = await bcrypt.compare(password, passwordHash);
    if (!isValid) {
      res.status(401).json({
        message: "Wrong password",
      });
      return;
    }

    //Generate JWT
    const token = jwt.sign({ role: "admin" }, jwtSecret, {
      expiresIn: "6h",
      algorithm: "HS256",
    });

    //Store JWT in HTTP-only cookies(Thanks GTP)
    res.cookie("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 2 * 60 * 60 * 1000,
      path: "/",
    });

    res.json({ message: "Login Successful" });
  } catch (error) {
    console.error("Error logging in:", error);
    res.status(500).json({
      message: "Login Failed",
    });
  }
});

router.get("/me", requireAuth, (_req, res) => {
  res.json({
    authenticated: true,
  });
});

router.post("/logout", (_req, res) => {
  res.clearCookie("admin_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  res.json({ message: "Logged out successfully" });
});

export default router;
