import { Router } from "express";
import { getProfile, updateProfile, changePassword, deleteAccount } from "../controllers/user.controller";
import { protect } from "../middlewares/authMiddleware";

const router = Router();

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.put("/password", protect, changePassword);
router.delete("/account", protect, deleteAccount);

export default router;