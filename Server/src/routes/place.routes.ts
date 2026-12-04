import { Router } from "express";
import { addLugar, getLugares, editLugar, deleteLugar } from "../controllers/place.controller";
import { protect } from "../middlewares/authMiddleware";

const router = Router();

router.post("/lugares", protect, addLugar);
router.get("/lugares", protect, getLugares);
router.put("/lugares/:id", protect, editLugar);
router.delete("/lugares/:id", protect, deleteLugar);

export default router;