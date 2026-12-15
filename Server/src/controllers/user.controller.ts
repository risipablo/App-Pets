import { Request, Response } from "express";
import { Types } from "mongoose";
import userModel from "../models/user.model";
import petModel from "../models/pet.model";
import enfermedadModel from "../models/enfermedad.model";
import historialModel from "../models/historial.model";
import gastoModel from "../models/expense.model";
import eventoModel from "../models/evento.model";
import alimentacionModel from "../models/alimentacion.model";
import lugarModel from "../models/place.model";
import supabase from "../service/supabase";
import { IUser } from "../types/user.type";

interface IUserRequest extends Request {
    user?: IUser & { _id: Types.ObjectId };
}

const GENDERS = ["masculino", "femenino", "otro", "prefiero_no_decir"] as const;

export const getProfile = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    try {
        const user = await userModel.findById(userId).select("-password");
        if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
        return res.json(user);
    } catch (err: any) {
        return res.status(500).json({ error: "Internal server error", details: err.message });
    }
};

export const updateProfile = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { name, email, phone, country, city, birthDate, gender } = req.body;

    try {
        if (name) {
            const nameExists = await userModel.findOne({ name, _id: { $ne: userId } });
            if (nameExists) return res.status(400).json({ error: "Este nombre ya está en uso" });
        }
        if (email) {
            const emailExists = await userModel.findOne({ email, _id: { $ne: userId } });
            if (emailExists) return res.status(400).json({ error: "Este email ya está en uso" });
        }
        if (gender && !GENDERS.includes(gender)) {
            return res.status(400).json({ error: "Género inválido" });
        }

        const updateData: Record<string, unknown> = {};
        if (name !== undefined) updateData.name = name;
        if (email !== undefined) updateData.email = email;
        if (phone !== undefined) updateData.phone = phone || null;
        if (country !== undefined) updateData.country = country || null;
        if (city !== undefined) updateData.city = city || null;
        if (gender !== undefined) updateData.gender = gender || null;

        if (birthDate !== undefined) {
            if (birthDate === null || birthDate === "") {
                updateData.birthDate = null;
            } else {
                const d = new Date(birthDate);
                if (isNaN(d.getTime())) {
                    return res.status(400).json({ error: "Fecha de nacimiento inválida" });
                }
                if (d > new Date()) {
                    return res.status(400).json({ error: "La fecha no puede ser futura" });
                }
                updateData.birthDate = d;
            }
        }

        const user = await userModel
            .findByIdAndUpdate(userId, updateData, { returnDocument: "after", runValidators: true })
            .select("-password");

        if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
        return res.json(user);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const changePassword = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
        return res.status(400).json({ error: "Completá todos los campos" });
    }
    if (newPassword.length < 9 || !/[A-Z]/.test(newPassword) || !/[a-z]/.test(newPassword) || !/\d/.test(newPassword)) {
        return res.status(400).json({
            error: "La nueva contraseña debe tener al menos 9 caracteres, mayúscula, minúscula y número",
        });
    }

    try {
        const user = await userModel.findById(userId);
        if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

        const valid = await user.comparePassword(currentPassword);
        if (!valid) return res.status(401).json({ error: "Contraseña actual incorrecta" });

        user.password = newPassword;
        await user.save();

        return res.json({ message: "Contraseña actualizada correctamente" });
    } catch (err: any) {
        return res.status(500).json({ error: "Internal server error", details: err.message });
    }
};

export const deleteAccount = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { password } = req.body;
    if (!password) {
        return res.status(400).json({ error: "Debés ingresar tu contraseña para confirmar" });
    }

    try {
        const user = await userModel.findById(userId);
        if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

        const valid = await user.comparePassword(password);
        if (!valid) return res.status(401).json({ error: "Contraseña incorrecta" });

        const pets = await petModel.find({ userId });
        const petIds = pets.map((p) => p._id);

        await Promise.all([
            enfermedadModel.deleteMany({ userId }),
            historialModel.deleteMany({ userId }),
            gastoModel.deleteMany({ userId }),
            eventoModel.deleteMany({ userId }),
            alimentacionModel.deleteMany({ userId }),
            lugarModel.deleteMany({ userId }),
            petModel.deleteMany({ userId }),
        ]);

        if (petIds.length > 0) {
            const paths: string[] = [];
            pets.forEach((p) => {
                if (p.avatarPublicId) paths.push(p.avatarPublicId);
            });
            if (paths.length > 0) {
                const bucket = process.env.SUPABASE_BUCKET || "avatars";
                await supabase.storage.from(bucket).remove(paths);
            }
        }

        await userModel.findByIdAndDelete(userId);

        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
        });

        return res.json({ message: "Cuenta eliminada correctamente" });
    } catch (err: any) {
        return res.status(500).json({ error: "Internal server error", details: err.message });
    }
};