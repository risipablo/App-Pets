import { Request, Response } from "express";
import { Types } from "mongoose";
import petModel from "../models/pet.model";
import { IUser } from "../types/user.type";
import historialModel from "../models/historial.model";

interface IUserRequest extends Request {
    user?: IUser & { _id: Types.ObjectId };
}

const TIPOS_VALIDOS = ["consulta", "vacuna", "cirugia", "desparasitacion", "control", "otro"] as const;

async function validarMascotaDelUsuario(petId: string, userId: Types.ObjectId): Promise<boolean> {
    if (!Types.ObjectId.isValid(petId)) return false;
    const pet = await petModel.findOne({ _id: petId, userId });
    return !!pet;
}

export const addHistorial = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

        const petId = typeof req.params.petId === "string" ? req.params.petId : undefined;
    const { tipo, titulo, descripcion, fecha, veterinario, clinica, costo } = req.body;

    if (!petId) return res.status(400).json({ error: "petId es requerido" });
    if (!titulo) return res.status(400).json({ error: "El título es requerido" });
    if (!tipo) return res.status(400).json({ error: "El tipo es requerido" });
    if (!fecha) return res.status(400).json({ error: "La fecha es requerida" });

    if (!TIPOS_VALIDOS.includes(tipo)) {
        return res.status(400).json({ error: `Tipo inválido. Valores válidos: ${TIPOS_VALIDOS.join(", ")}` });
    }

    try {
        const pertenece = await validarMascotaDelUsuario(petId, userId);
        if (!pertenece) return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });

        const nuevo = new historialModel({
            userId,
            petId,
            tipo,
            titulo,
            descripcion: descripcion || null,
            fecha,
            veterinario: veterinario || null,
            clinica: clinica || null,
            costo: costo || 0,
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

        const petId = typeof req.params.petId === "string" ? req.params.petId : undefined;
    const { tipo } = req.query;

    if (!petId) return res.status(400).json({ error: "petId es requerido" });

    try {
        const pertenece = await validarMascotaDelUsuario(petId, userId);
        if (!pertenece) return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });

        const filtro: Record<string, unknown> = { petId, userId };
        if (tipo && typeof tipo === "string") filtro.tipo = tipo;

        const historial = await historialModel.find(filtro).sort({ fecha: -1 });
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
        return res.status(400).json({ error: `Tipo inválido.` });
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
            { new: true, runValidators: true }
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

export const getResumenHistorialByPet = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

        const petId = typeof req.params.petId === "string" ? req.params.petId : undefined;
    if (!petId) return res.status(400).json({ error: "petId es requerido" });

    try {
        const pertenece = await validarMascotaDelUsuario(petId, userId);
        if (!pertenece) return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });

        const resumen = await historialModel.aggregate([
            { $match: { petId: new Types.ObjectId(petId), userId } },
            { $group: { _id: "$tipo", count: { $sum: 1 } } },
        ]);

        const resultado = {
            consulta: 0, vacuna: 0, cirugia: 0, desparasitacion: 0, control: 0, otro: 0, total: 0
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