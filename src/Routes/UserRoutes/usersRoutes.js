import express from "express";

import { verifyAccessToken, verifyRefreshToken } from "../../middleware/index.js";
import { handleUserSignin, handleUserSignup, logout , getAllUsers, refreshAccessToken } from "../../Controllers/index.js";

const router = express.Router();
// --- Protected Route
router.get("/users", verifyAccessToken, getAllUsers);

// --- Auth Routes- Public Routes
router.post("/signup", handleUserSignup);
router.post("/signin", handleUserSignin);
router.post("/token", verifyRefreshToken, refreshAccessToken);
router.post("/logout", logout);

export default router;

