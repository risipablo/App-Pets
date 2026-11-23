import { Router } from "express";

import { protect } from "../middlewares/authMiddleware";
import { addHistorial, deleteHistorial, editHistorial, getHistorialByPet, getResumenHistorialByPet } from "../controllers/history.controller";

const router = Router();

router.post("/:petId/historial", protect, addHistorial);
router.get("/:petId/historial", protect, getHistorialByPet);
router.get("/:petId/historial/resumen", protect, getResumenHistorialByPet);
router.put("/historial/:id", protect, editHistorial);
router.delete("/historial/:id", protect, deleteHistorial);

export default router;