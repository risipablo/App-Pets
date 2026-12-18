import { Request, Response } from "express";
import { Types } from "mongoose";
import gastoModel from "../models/expense.model";
import petModel from "../models/pet.model";
import { IUser } from "../types/user.type";

interface IUserRequest extends Request {
    user?: IUser & { _id: Types.ObjectId };
}

const CATEGORIAS_VALIDAS = ["alimento", "veterinaria", "medicamentos", "juguetes", "higiene", "peluqueria", "otros"] as const;
const METODOS_VALIDOS = ["efectivo", "tarjeta", "transferencia", "otro"] as const;

async function validarMascotaDelUsuario(petId: string, userId: Types.ObjectId): Promise<boolean> {
    if (!Types.ObjectId.isValid(petId)) return false;
    const pet = await petModel.findOne({ _id: petId, userId });
    return !!pet;
}

export const addGasto = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { petId } = req.params;
    const { categoria, descripcion, monto, fecha, metodoPago } = req.body;

    if (!petId || typeof petId !== "string") return res.status(400).json({ error: "petId es requerido" });
    if (!descripcion) return res.status(400).json({ error: "La descripción es requerida" });
    if (!monto || monto <= 0) return res.status(400).json({ error: "El monto debe ser mayor a 0" });
    if (!categoria) return res.status(400).json({ error: "La categoría es requerida" });

    if (!CATEGORIAS_VALIDAS.includes(categoria)) {
        return res.status(400).json({ error: "Categoría inválida." });
    }
    if (metodoPago && !METODOS_VALIDOS.includes(metodoPago)) {
        return res.status(400).json({ error: "Método de pago inválido." });
    }

    try {
        const pertenece = await validarMascotaDelUsuario(petId, userId);
        if (!pertenece) return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });

        const nuevo = new gastoModel({
            userId, petId, categoria, descripcion, monto,
            fecha: fecha || new Date(),
            metodoPago: metodoPago || "efectivo",
        });

        const result = await nuevo.save();
        return res.status(201).json(result);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error", details: err.message });
    }
};

export const getGastosByPet = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { petId } = req.params;
    const { categoria } = req.query;

    if (!petId || typeof petId !== "string") return res.status(400).json({ error: "petId es requerido" });

    try {
        const pertenece = await validarMascotaDelUsuario(petId, userId);
        if (!pertenece) return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });

        const filtro: Record<string, unknown> = { petId, userId };
        if (categoria && typeof categoria === "string") filtro.categoria = categoria;

        const gastos = await gastoModel.find(filtro).sort({ fecha: -1 });
        return res.json(gastos);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getGastosGlobales = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    try {
        const gastos = await gastoModel
            .find({ userId })
            .populate("petId", "name type avatarUrl")
            .sort({ fecha: -1 });
        return res.json(gastos);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const editGasto = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    const { categoria, descripcion, monto, fecha, metodoPago } = req.body;

    if (!id) return res.status(400).json({ error: "ID es requerido" });
    if (categoria && !CATEGORIAS_VALIDAS.includes(categoria)) {
        return res.status(400).json({ error: "Categoría inválida." });
    }

    try {
        const updateData: Record<string, unknown> = {};
        if (categoria !== undefined) updateData.categoria = categoria;
        if (descripcion !== undefined) updateData.descripcion = descripcion;
        if (monto !== undefined) updateData.monto = monto;
        if (fecha !== undefined) updateData.fecha = fecha;
        if (metodoPago !== undefined) updateData.metodoPago = metodoPago;

        const updated = await gastoModel.findOneAndUpdate(
            { _id: id, userId },
            updateData,
            { returnDocument: "after", runValidators: true }
        );

        if (!updated) return res.status(404).json({ error: "Gasto no encontrado" });
        return res.json(updated);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteGasto = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    if (!id) return res.status(400).json({ error: "ID es requerido" });

    try {
        const deleted = await gastoModel.findOneAndDelete({ _id: id, userId });
        if (!deleted) return res.status(404).json({ error: "Gasto no encontrado" });
        return res.json({ message: "Gasto eliminado" });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteManyGastos = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({ error: "Debés enviar al menos un ID" });
    }

    try {
        const result = await gastoModel.deleteMany({ _id: { $in: ids }, userId });
        return res.json({
            message: "Gastos eliminados",
            deletedCount: result.deletedCount,
        });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteGastosByFilter = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { petId, categoria } = req.params;

    if (!categoria || !CATEGORIAS_VALIDAS.includes(categoria as any)) {
        return res.status(400).json({ error: "Categoría inválida" });
    }

    try {
        const filtro: Record<string, unknown> = { userId, categoria };

        if (petId && petId !== "global") {
            if (typeof petId !== "string") {
                return res.status(400).json({ error: "petId inválido" });
            }
            if (!(await validarMascotaDelUsuario(petId, userId))) {
                return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });
            }
            filtro.petId = petId;
        }

        const result = await gastoModel.deleteMany(filtro);
        return res.json({
            message: "Gastos del filtro eliminados",
            deletedCount: result.deletedCount,
        });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getResumenGastos = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { petId } = req.params;

    try {
        const matchStage: any = { userId: new Types.ObjectId(userId) };
        if (typeof petId === "string") {
            matchStage.petId = new Types.ObjectId(petId);
        }

        const resumen = await gastoModel.aggregate([
            { $match: matchStage },
            { $group: { _id: "$categoria", total: { $sum: "$monto" }, count: { $sum: 1 } } },
        ]);

        const resultado = {
            alimento: 0, veterinaria: 0, medicamentos: 0, juguetes: 0,
            higiene: 0, peluqueria: 0, otros: 0, total: 0,
        };
        resumen.forEach((r) => {
            if (r._id in resultado) resultado[r._id as keyof typeof resultado] = r.total;
            resultado.total += r.total;
        });

        return res.json(resultado);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};