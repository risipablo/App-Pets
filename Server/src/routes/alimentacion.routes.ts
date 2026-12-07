import { Router } from "express";
import { 
    addAlimentacion, 
    editAlimentacion, 
    getAlimentacionByPet, 
    deleteAlimentacion 
} from "../controllers/alimentacion.controller";
import { protect } from "../middlewares/authMiddleware";

const router = Router();


router.post("/:petId/alimentacion", protect, addAlimentacion);
router.get("/:petId/alimentacion", protect, getAlimentacionByPet);
router.put("/alimentacion/:id", protect, editAlimentacion); 
router.delete("/alimentacion/:id", protect, deleteAlimentacion);

export default router;