import { Router } from "express";

import { protect } from "../middlewares/authMiddleware";
import { getDashboardData } from "../controllers/dashboard.controller";

const router = Router();

router.get("/", protect, getDashboardData);

export default router;