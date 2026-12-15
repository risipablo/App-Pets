import { Router } from "express";
import { loginUser, logoutUser, registerUser, loginLimiter } from "../controllers/auth.controller";
import { protect } from "../middlewares/authMiddleware";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginLimiter, loginUser);
router.post("/logout", protect, logoutUser);

export default router;