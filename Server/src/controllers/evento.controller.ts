import { Request, Response } from "express";
import { Types } from "mongoose";
import eventoModel from "../models/evento.model";
import petModel from "../models/pet.model";
import { IUser } from "../types/user.type";

interface IUserRequest extends Request {
    user?: IUser & { _id: Types.ObjectId };
}

const CATEGORIAS = ["consulta", "tratamiento", "medicamento", "vacuna", "alimento", "caducidad", "otro"] as const;

async function validarMascota(petId: string | string[], userId: Types.ObjectId): Promise<boolean> {
    if (typeof petId !== "string" || !Types.ObjectId.isValid(petId)) return false;
    return !!(await petModel.findOne({ _id: petId, userId }));
}

export const addEvento = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { petId } = req.params;
    const { titulo, descripcion, fechaInicio, fechaFin, todoElDia, categoria, completado } = req.body;

    if (!petId) return res.status(400).json({ error: "petId es requerido" });
    if (!titulo) return res.status(400).json({ error: "El título es requerido" });
    if (!fechaInicio) return res.status(400).json({ error: "La fecha de inicio es requerida" });
    if (!categoria || !CATEGORIAS.includes(categoria)) return res.status(400).json({ error: "Categoría inválida" });

    try {
        if (!(await validarMascota(petId, userId))) return res.status(404).json({ error: "Mascota no autorizada" });

        const nuevo = new eventoModel({
            userId,
            petId,
            titulo,
            descripcion: descripcion || null,
            fechaInicio,
            fechaFin: fechaFin || null,
            todoElDia: todoElDia || false,
            categoria,
            completado: completado || false,
        });
        const result = await nuevo.save();
        return res.status(201).json(result);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getEventosByPet = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { petId } = req.params;
    if (!petId) return res.status(400).json({ error: "petId es requerido" });

    try {
        if (!(await validarMascota(petId, userId))) return res.status(404).json({ error: "Mascota no autorizada" });
        const eventos = await eventoModel.find({ petId, userId }).sort({ fechaInicio: 1 });
        return res.json(eventos);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getEventosGlobales = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    try {
        const eventos = await eventoModel
            .find({ userId })
            .populate("petId", "name type avatarUrl")
            .sort({ fechaInicio: 1 });
        return res.json(eventos);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const editEvento = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    try {
        const updated = await eventoModel.findOneAndUpdate(
            { _id: id, userId },
            req.body,
            { returnDocument: "after", runValidators: true }
        );
        if (!updated) return res.status(404).json({ error: "Evento no encontrado" });
        return res.json(updated);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteEvento = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    try {
        const deleted = await eventoModel.findOneAndDelete({ _id: id, userId });
        if (!deleted) return res.status(404).json({ error: "Evento no encontrado" });
        return res.json({ message: "Evento eliminado" });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};