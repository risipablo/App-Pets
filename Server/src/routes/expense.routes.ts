import { Router } from "express";
import {
    addGasto,
    getGastosByPet,
    getGastosGlobales,
    editGasto,
    deleteGasto,
    deleteManyGastos,
    deleteGastosByFilter,
    getResumenGastos,
} from "../controllers/expense.controller";
import { protect } from "../middlewares/authMiddleware";

const router = Router();

router.post("/:petId/gastos", protect, addGasto);
router.get("/:petId/gastos", protect, getGastosByPet);
router.get("/gastos/global", protect, getGastosGlobales);
router.get("/gastos/resumen/:petId?", protect, getResumenGastos);
router.delete("/gastos/bulk", protect, deleteManyGastos);
router.delete("/gastos/filter/:petId/:categoria", protect, deleteGastosByFilter);
router.put("/gastos/:id", protect, editGasto);
router.delete("/gastos/:id", protect, deleteGasto);

export default router;