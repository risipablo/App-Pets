import { Request, Response } from "express";
import { Types } from "mongoose";
import lugarModel from "../models/place.model";
import { IUser } from "../types/user.type";

interface IUserRequest extends Request {
    user?: IUser & { _id: Types.ObjectId };
}

export const addLugar = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { nombre, categoria, direccion, telefono, petIds, notas } = req.body;

    if (!nombre || !categoria) return res.status(400).json({ error: "Nombre y categoría son requeridos" });

    try {
        const nuevo = new lugarModel({
            userId, 
            nombre, 
            categoria, 
            direccion: direccion || null, 
            telefono: telefono || null,
            petIds: Array.isArray(petIds) ? petIds : [], 
            notas: notas || null 
        });
        const result = await nuevo.save();
        return res.status(201).json(result);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getLugares = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    try {
        const lugares = await lugarModel.find({ userId }).populate('petIds', 'name type avatarUrl');
        return res.json(lugares);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const editLugar = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    try {
        const updated = await lugarModel.findOneAndUpdate(
            { _id: id, userId }, req.body, { new: true, runValidators: true }
        ).populate('petIds', 'name type avatarUrl');
        if (!updated) return res.status(404).json({ error: "Lugar no encontrado" });
        return res.json(updated);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteLugar = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    try {
        const deleted = await lugarModel.findOneAndDelete({ _id: id, userId });
        if (!deleted) return res.status(404).json({ error: "Lugar no encontrado" });
        return res.json({ message: "Lugar eliminado" });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};