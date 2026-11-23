import { Request, Response } from "express";
import { Types } from "mongoose";
import enfermedadModel from "../models/enfermedad.model";
import petModel from "../models/pet.model";
import { IUser } from "../types/user.type";

interface IUserRequest extends Request<Record<string, string>> {
    user?: IUser & { _id: Types.ObjectId };
}

const ESTADOS_VALIDOS = ["activa", "en_tratamiento", "recuperada", "cronica"] as const;
const GRAVEDADES_VALIDAS = ["leve", "moderada", "grave"] as const;

function obtenerParametro(reqParam: string | string[] | undefined): string | undefined {
    return typeof reqParam === "string" ? reqParam : undefined;
}

async function validarMascotaDelUsuario(petId: string, userId: Types.ObjectId): Promise<boolean> {
    if (!Types.ObjectId.isValid(petId)) return false;
    const pet = await petModel.findOne({ _id: petId, userId });
    return !!pet;
}

export const addEnfermedad = async (req: IUserRequest, res: Response) => {
    console.log("--- [POST] addEnfermedad ---");
    console.log("Params:", req.params);
    console.log("Body:", req.body);

    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    
    const { petId } = req.params;
    const { nombre, descripcion, fechaDiagnostico, gravedad, estado, medicamentos, veterinario, notas } = req.body;

    if (!petId) {
        return res.status(400).json({ error: "petId es requerido" });
    }
    if (!nombre) {
        return res.status(400).json({ error: "El nombre es requerido" });
    }
    if (!gravedad) {
        return res.status(400).json({ error: "La gravedad es requerida" });
    }
    if (!fechaDiagnostico) {
        return res.status(400).json({ error: "La fecha de diagnóstico es requerida" });
    }

    try {
        const pertenece = await validarMascotaDelUsuario(petId, userId);
        if (!pertenece) {
            return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });
        }

        const nueva = new enfermedadModel({
            userId,
            petId, 
            nombre,
            descripcion: descripcion || null,
            fechaDiagnostico,
            gravedad,
            estado: estado || "activa",
            medicamentos: Array.isArray(medicamentos) ? medicamentos : [],
            veterinario: veterinario || null,
            notas: notas || null,
        });

        const result = await nueva.save();
        console.log("¡Guardado exitosamente!", result._id);
        
        return res.status(201).json(result);

    } catch (err: any) {
        console.error("❌ ERROR AL GUARDAR ENFERMEDAD:", err);
        if (err.name === "ValidationError") {
            return res.status(400).json({ error: err.message });
        }
        return res.status(500).json({ error: "Internal server error", details: err.message });
    }
};

export const getEnfermedadesByPet = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { petId } = req.params;
    const { estado, gravedad } = req.query;

    if (!petId) return res.status(400).json({ error: "petId es requerido" });

    try {
        const pertenece = await validarMascotaDelUsuario(petId, userId);
        if (!pertenece) {
            return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });
        }

        const filtro: Record<string, unknown> = { petId, userId };
        if (estado && typeof estado === "string") filtro.estado = estado;
        if (gravedad && typeof gravedad === "string") filtro.gravedad = gravedad;

        const enfermedades = await enfermedadModel
            .find(filtro)
            .sort({ fechaDiagnostico: -1 });

        return res.json(enfermedades);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getEnfermedadById = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    if (!id) return res.status(400).json({ error: "ID es requerido" });

    try {
        const enfermedad = await enfermedadModel.findOne({ _id: id, userId });
        if (!enfermedad) return res.status(404).json({ error: "Enfermedad no encontrada" });
        return res.json(enfermedad);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const editEnfermedad = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    if (!id) return res.status(400).json({ error: "ID es requerido" });

    const { nombre, descripcion, fechaDiagnostico, gravedad, estado, medicamentos, veterinario, notas } = req.body;

    if (gravedad && !GRAVEDADES_VALIDAS.includes(gravedad)) {
        return res.status(400).json({ error: `Gravedad inválida.` });
    }
    if (estado && !ESTADOS_VALIDOS.includes(estado)) {
        return res.status(400).json({ error: `Estado inválido.` });
    }

    try {
        const updateData: Record<string, unknown> = {};
        if (nombre !== undefined) updateData.nombre = nombre;
        if (descripcion !== undefined) updateData.descripcion = descripcion;
        if (fechaDiagnostico !== undefined) updateData.fechaDiagnostico = fechaDiagnostico;
        if (gravedad !== undefined) updateData.gravedad = gravedad;
        if (estado !== undefined) updateData.estado = estado;
        if (medicamentos !== undefined) updateData.medicamentos = medicamentos;
        if (veterinario !== undefined) updateData.veterinario = veterinario;
        if (notas !== undefined) updateData.notas = notas;

        const updated = await enfermedadModel.findOneAndUpdate(
            { _id: id, userId },
            updateData,
            { new: true, runValidators: true }
        );

        if (!updated) return res.status(404).json({ error: "Enfermedad no encontrada" });
        return res.json(updated);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteEnfermedad = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    if (!id) return res.status(400).json({ error: "ID es requerido" });

    try {
        const deleted = await enfermedadModel.findOneAndDelete({ _id: id, userId });
        if (!deleted) return res.status(404).json({ error: "Enfermedad no encontrada" });
        return res.json({ message: "Enfermedad eliminada" });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteAllEnfermedadesByPet = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { petId } = req.params;
    if (!petId) return res.status(400).json({ error: "petId es requerido" });

    try {
        const pertenece = await validarMascotaDelUsuario(petId, userId);
        if (!pertenece) {
            return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });
        }

        const result = await enfermedadModel.deleteMany({ petId, userId });
        return res.json({ message: "Enfermedades eliminadas", count: result.deletedCount });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getResumenEnfermedadesByPet = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { petId } = req.params;
    if (!petId) return res.status(400).json({ error: "petId es requerido" });

    try {
        const pertenece = await validarMascotaDelUsuario(petId, userId);
        if (!pertenece) {
            return res.status(404).json({ error: "Mascota no encontrada o no autorizada" });
        }

        const resumen = await enfermedadModel.aggregate([
            { $match: { petId: new Types.ObjectId(petId), userId } },
            { $group: { _id: "$estado", count: { $sum: 1 } } },
        ]);

        const resultado = { activa: 0, en_tratamiento: 0, recuperada: 0, cronica: 0, total: 0 };
        resumen.forEach((r) => {
            if (r._id in resultado) resultado[r._id as keyof typeof resultado] = r.count;
            resultado.total += r.count;
        });

        return res.json(resultado);
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};