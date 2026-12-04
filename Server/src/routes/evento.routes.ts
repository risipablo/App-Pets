import { Router } from "express";
import { addEvento, getEventosByPet, getEventosGlobales, editEvento, deleteEvento } from "../controllers/evento.controller";
import { protect } from "../middlewares/authMiddleware";

const router = Router();

router.post("/:petId/eventos", protect, addEvento);
router.get("/:petId/eventos", protect, getEventosByPet);
router.get("/eventos/global", protect, getEventosGlobales);
router.put("/eventos/:id", protect, editEvento);
router.delete("/eventos/:id", protect, deleteEvento);

export default router;