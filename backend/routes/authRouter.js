import express from "express";
import { signup, login, logout, forgotPassword, resetPassword, verifyEmail, checkAuth } from "../controllers/authController.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.get('/auth-check', verifyToken, checkAuth)

router.post('/signup', signup)
router.post('/login', login)
router.post('/logout', logout)
router.post('/verify-email', verifyEmail)
router.post('/forget-password', forgotPassword)
router.post('/reset-password/:token', resetPassword)

export default router;
