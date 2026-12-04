import { Request, Response } from "express";
import { Types } from "mongoose";
import alimentacionModel from "../models/alimentacion.model";
import petModel from "../models/pet.model";
import { IUser } from "../types/user.type";

interface IUserRequest extends Request {
    user?: IUser & { _id: Types.ObjectId };
}

const TIPOS = ["seco", "humedo", "mixto", "barf"] as const;

async function validarMascota(petId: string, userId: Types.ObjectId): Promise<boolean> {
    if (!Types.ObjectId.isValid(petId)) return false;
    return !!(await petModel.findOne({ _id: petId, userId }));
}

export const addAlimentacion = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { petId } = req.params;
    const { marca, tipo, kilos,cantidadGramos, vecesAlDia, notas } = req.body;

    if (typeof petId !== "string" || !petId) return res.status(400).json({ error: "petId es requerido" });
    if (!kilos) return res.status(400).json({ error: "Los kilos son requerido" });
    if (!marca) return res.status(400).json({ error: "La marca es requerida" });
    if (!tipo || !TIPOS.includes(tipo)) return res.status(400).json({ error: "Tipo inválido" });
    if (!cantidadGramos || !vecesAlDia) return res.status(400).json({ error: "Cantidad y frecuencia requeridas" });

    try {
        if (!(await validarMascota(petId, userId))) return res.status(404).json({ error: "Mascota no autorizada" });

        // Desactivar dietas anteriores (opcional, para llevar historial)
        await alimentacionModel.updateMany({ petId, userId, activo: true }, { activo: false });

        const nuevo = new alimentacionModel({
            userId, petId, marca, tipo, kilos,cantidadGramos, vecesAlDia, notas: notas || null, activo: true
        });
        const result = await nuevo.save();
        return res.status(201).json(result);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getAlimentacionByPet = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { petId } = req.params;       
    try {
        if (typeof petId !== "string" || !petId) return res.status(400).json({ error: "petId es requerido" });
        if (!(await validarMascota(petId, userId))) return res.status(404).json({ error: "Mascota no autorizada" });
        
        // Traer solo la activa o todo el historial si se pide
        const alimentaciones = await alimentacionModel.find({ petId, userId }).sort({ createdAt: -1 });
        return res.json(alimentaciones);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const editAlimentacion = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    try {
        const updated = await alimentacionModel.findOneAndUpdate(
            { _id: id, userId }, req.body, { new: true, runValidators: true }
        );
        if (!updated) return res.status(404).json({ error: "Registro no encontrado" });
        return res.json(updated);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteAlimentacion = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    try {
        const deleted = await alimentacionModel.findOneAndDelete({ _id: id, userId });
        if (!deleted) return res.status(404).json({ error: "Registro no encontrado" });
        return res.json({ message: "Registro eliminado" });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};