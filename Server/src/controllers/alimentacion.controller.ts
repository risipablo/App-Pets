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

    const petIdParam = req.params.petId;
    const petId = typeof petIdParam === "string" ? petIdParam : "";
    const { marca, tipo, kilos, cantidadGramos, vecesAlDia, notas } = req.body;

    if (!petId) return res.status(400).json({ error: "petId es requerido" });
    if (!marca || !tipo || !kilos) return res.status(400).json({ error: "Faltan campos requeridos" });
    if (!TIPOS.includes(tipo)) return res.status(400).json({ error: "Tipo inválido" });

    try {
        if (!(await validarMascota(petId, userId))) return res.status(404).json({ error: "Mascota no autorizada" });

        const nuevo = new alimentacionModel({
            userId, petId, marca, tipo, kilos, cantidadGramos, vecesAlDia, notas: notas || null, activo:true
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

    const petIdParam = req.params.petId;
    const petId = typeof petIdParam === "string" ? petIdParam : "";
    try {
        if (!(await validarMascota(petId, userId))) return res.status(404).json({ error: "Mascota no autorizada" });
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
            { _id: id, userId }, 
            req.body, 
            
            { returnDocument: 'after', runValidators: true }
        );
        if (!updated) return res.status(404).json({ error: "Registro no encontrado" });
        return res.json(updated);
    } catch (err: any) {
        if (err.name === "ValidationError") return res.status(400).json({ error: err.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const toggleAlimentacion = async (req:IUserRequest,res:Response) => {
    const userId = req.user?._id
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const {id} = req.params
    const {activo} = req.body

    try{
        const updated = await alimentacionModel.findOneAndUpdate(
            {_id:id, userId},
            {activo},
            {returnDocument: 'after'}
        )
        if (!updated) return res.status(404).json({ error: "Registro no encontrado" });
        return res.json(updated);
    } catch(err:any){
        return res.status(500).json({error: 'Internal server error'})
    }

}


export const deleteAlimentacion = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { id } = req.params;
    try {
        const deleted = await alimentacionModel.findOneAndDelete({ _id: id, userId });
        if (!deleted) return res.status(404).json({ error: "Registro no encontrado" });
        return res.json({ message: "Alimento eliminado" });
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" });
    }
};