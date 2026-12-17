import { Request, Response } from "express";
import { Types } from "mongoose";
import historialModel from "../models/historial.model";
import petModel from "../models/pet.model";
import { IUser } from "../types/user.type";

interface IUserRequest extends Request {
    user?: IUser & { _id: Types.ObjectId };
}

const TIPOS_VALIDOS = ["consulta", "vacuna", "cirugia", "pastilla", "pipeta", "desparasitacion", "control", "otro"] as const;

async function validarMascotaDelUsuario(petId: string, userId: Types.ObjectId): Promise<boolean> {
    if (!Types.ObjectId.isValid(petId)) return false;
    const pet = await petModel.findOne({ _id: petId, userId });
    return !!pet;
}

export const addHistorial = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const petId = Array.isArray(req.params.petId) ? req.params.petId[0] : req.params.petId;
    const { tipo, titulo, descripcion, fecha, veterinario, clinica, costo } = req.body;

    if (!petId) return res.status(400).json({ error: "petId es requerido" });
    if (!titulo) return res.status(400).json({ error: "El título es requerido" });
    if (!tipo) return res.status(400).json({ error: "El tipo es requerido" });
    if (!fecha) return res.status(400).json({ error: "La fecha es requerida" });
    if (!TIPOS_VALIDOS.includes(tipo)) {
        return res.status(400).json({ error: `Tipo inválido. Valores válidos: ${TIPOS_VALIDOS.join(", ")}` });
    }

    try {
        if (!(await validarMascotaDelUsuario(petId, userId))) {
            return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });
        }

        const nuevo = new historialModel({
            userId, petId, tipo, titulo,
            descripcion: descripcion || null,
            fecha, veterinario: veterinario || null,
            clinica: clinica || null, costo: costo || 0,
        });

        const result = await nuevo.save();
        return res.status(201).json(result);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error", details: err.message });
    }
};

export const getHistorialByPet = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const petId = Array.isArray(req.params.petId) ? req.params.petId[0] : req.params.petId;
    const { tipo } = req.query;

    if (!petId) return res.status(400).json({ error: "petId es requerido" });

    try {
        if (!(await validarMascotaDelUsuario(petId, userId))) {
            return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });
        }

        const filtro: Record<string, unknown> = { petId, userId };
        if (tipo && typeof tipo === "string") filtro.tipo = tipo;

        const historial = await historialModel.find(filtro).sort({ fecha: 1, createdAt: 1 });
        return res.json(historial);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const editHistorial = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    const { tipo, titulo, descripcion, fecha, veterinario, clinica, costo } = req.body;

    if (!id) return res.status(400).json({ error: "ID es requerido" });
    if (tipo && !TIPOS_VALIDOS.includes(tipo)) {
        return res.status(400).json({ error: "Tipo inválido." });
    }

    try {
        const updateData: Record<string, unknown> = {};
        if (tipo !== undefined) updateData.tipo = tipo;
        if (titulo !== undefined) updateData.titulo = titulo;
        if (descripcion !== undefined) updateData.descripcion = descripcion;
        if (fecha !== undefined) updateData.fecha = fecha;
        if (veterinario !== undefined) updateData.veterinario = veterinario;
        if (clinica !== undefined) updateData.clinica = clinica;
        if (costo !== undefined) updateData.costo = costo;

        const updated = await historialModel.findOneAndUpdate(
            { _id: id, userId },
            updateData,
            { returnDocument: "after", runValidators: true }
        );

        if (!updated) return res.status(404).json({ error: "Registro no encontrado" });
        return res.json(updated);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteHistorial = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    if (!id) return res.status(400).json({ error: "ID es requerido" });

    try {
        const deleted = await historialModel.findOneAndDelete({ _id: id, userId });
        if (!deleted) return res.status(404).json({ error: "Registro no encontrado" });
        return res.json({ message: "Registro eliminado" });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteManyHistorial = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
        return res.status(400).json({ error: "Debés enviar al menos un ID" });
    }

    try {
        const result = await historialModel.deleteMany({ _id: { $in: ids }, userId });
        return res.json({
            message: "Registros eliminados",
            deletedCount: result.deletedCount,
        });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteHistorialByFilter = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const petId = Array.isArray(req.params.petId) ? req.params.petId[0] : req.params.petId;
    const { tipo } = req.params;
    if (!petId) return res.status(400).json({ error: "petId es requerido" });
    if (!tipo || !TIPOS_VALIDOS.includes(tipo as any)) {
        return res.status(400).json({ error: "Tipo inválido" });
    }

    try {
        if (!(await validarMascotaDelUsuario(petId, userId))) {
            return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });
        }

        const result = await historialModel.deleteMany({ petId, userId, tipo });
        return res.json({
            message: "Registros del filtro eliminados",
            deletedCount: result.deletedCount,
        });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getResumenHistorialByPet = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const petId = Array.isArray(req.params.petId) ? req.params.petId[0] : req.params.petId;
    if (!petId) return res.status(400).json({ error: "petId es requerido" });

    try {
        if (!(await validarMascotaDelUsuario(petId, userId))) {
            return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });
        }

        const resumen = await historialModel.aggregate([
            { $match: { petId: new Types.ObjectId(petId), userId } },
            { $group: { _id: "$tipo", count: { $sum: 1 } } },
        ]);

        const resultado = {
            consulta: 0, vacuna: 0, cirugia: 0, pastilla: 0, pipeta: 0,
            desparasitacion: 0, control: 0, otro: 0, total: 0,
        };

        resumen.forEach((r) => {
            if (r._id in resultado) resultado[r._id as keyof typeof resultado] = r.count;
            resultado.total += r.count;
        });

        return res.json(resultado);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};