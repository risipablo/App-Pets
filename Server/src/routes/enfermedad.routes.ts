import { Router } from "express";
import {
    addEnfermedad, getEnfermedadesByPet, editEnfermedad,
    deleteEnfermedad, getResumenEnfermedadesByPet
} from "../controllers/enfermedad.controller";
import { protect } from "../middlewares/authMiddleware";

const router = Router();

router.post("/:petId/enfermedades", protect, addEnfermedad);
router.get("/:petId/enfermedades", protect, getEnfermedadesByPet);
router.get("/:petId/enfermedades/resumen", protect, getResumenEnfermedadesByPet);
router.put("/enfermedades/:id", protect, editEnfermedad);
router.delete("/enfermedades/:id", protect, deleteEnfermedad);

export default router;