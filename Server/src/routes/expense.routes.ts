import { Router } from "express";

import { protect } from "../middlewares/authMiddleware";
import { addGasto, deleteGasto, editGasto, getGastosByPet, getGastosGlobales, getResumenGastos } from "../controllers/expense.controller";

const router = Router();

router.post("/:petId/gastos", protect, addGasto);
router.get("/:petId/gastos", protect, getGastosByPet);
router.get("/gastos/global", protect, getGastosGlobales);
router.get("/gastos/resumen/:petId?", protect, getResumenGastos);
router.put("/gastos/:id", protect, editGasto);
router.delete("/gastos/:id", protect, deleteGasto);

export default router;