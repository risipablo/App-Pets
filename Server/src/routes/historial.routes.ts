import { Router } from "express";
import {
    addHistorial,
    getHistorialByPet,
    editHistorial,
    deleteHistorial,
    deleteManyHistorial,
    deleteHistorialByFilter,
    getResumenHistorialByPet,
} from "../controllers/history.controller";
import { protect } from "../middlewares/authMiddleware";

const router = Router();

router.post("/:petId/historial", protect, addHistorial);
router.get("/:petId/historial", protect, getHistorialByPet);
router.get("/:petId/historial/resumen", protect, getResumenHistorialByPet);
router.delete("/:petId/historial/filter/:tipo", protect, deleteHistorialByFilter);
router.delete("/historial/bulk", protect, deleteManyHistorial);
router.put("/historial/:id", protect, editHistorial);
router.delete("/historial/:id", protect, deleteHistorial);

export default router;