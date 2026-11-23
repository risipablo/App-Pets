import { Request, Response } from "express";
import petModel from "../models/pet.model";
import { Types } from "mongoose";
import { IUser } from "../types/user.type";
import supabase from "../service/supabase";
import EnfermedadModel from "../models/enfermedad.model";

interface IUserRequest extends Request {
  user?: IUser & { _id: Types.ObjectId };
}

const BUCKET_NAME = process.env.SUPABASE_BUCKET || "avatars";
const MAX_PETS_PER_USER = 5;

export const getPet = async (req: IUserRequest, res: Response) => {
  const userId = req.user?._id;
  if (!userId) return res.status(401).json({ error: "Not authorized" });

  try {
    const pets = await petModel.find({ userId });
    res.json(pets);
  } catch (err) {
    const error = err as Error;
    if (error.name === "ValidationError")
      return res.status(400).json({ error: error.message });
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const addPet = async (req: IUserRequest, res: Response) => {
  const { name, breed, type, age, sex, castrated, birthDate, weight } = req.body;
  const userId = req.user?._id;

  if (!userId) return res.status(401).json({ error: "Not authorized" });

  if (!name || !breed || !type || !age || !sex) {
    return res.status(400).json({
      message: "Missing required fields: name, breed, type, age, sex",
    });
  }

  try {
  
    const count = await petModel.countDocuments({ userId });
    if (count >= MAX_PETS_PER_USER) {
      return res.status(400).json({
        error: `Límite alcanzado. Máximo ${MAX_PETS_PER_USER} mascotas por usuario.`,
      });
    }

    const newPet = new petModel({
      name,
      breed,
      type,
      age,
      sex,
      castrated,
      birthDate: birthDate || null,
      weight: weight || null,
      userId,
    });

    const result = await newPet.save();
    res.status(201).json(result);
  } catch (err) {
    const error = err as Error;
    if (error.name === "ValidationError")
      return res.status(400).json({ error: error.message });
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const deletePet = async (req: IUserRequest, res: Response) => {
    const { id } = req.params;
    const userId = req.user?._id;

    if (!id) return res.status(400).json({ error: "ID is required" });
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    try {
        const pet = await petModel.findOneAndDelete({ _id: id, userId });
        if (!pet) return res.status(401).json({ error: "User not authorized" });

        // Cascade delete de los 5 módulos por mascota
        await Promise.all([
            EnfermedadModel.deleteMany({ petId: id, userId }),
            // HistorialModel.deleteMany({ petId: id, userId }),
            // AlimentacionModel.deleteMany({ petId: id, userId }),
            // ArchivoModel.deleteMany({ petId: id, userId }),
            // GastoModel.deleteMany({ petId: id, userId }),
        ]);

        // Imagen en Supabase
        if (pet.avatarPublicId) {
            await supabase.storage.from(BUCKET_NAME).remove([pet.avatarPublicId]);
        }

        res.json(pet);
    } catch (err) {
        const error = err as Error;
        if (error.name === "ValidationError")
            return res.status(400).json({ error: error.message });
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const deleteAllPet = async (req: IUserRequest, res: Response) => {
  const userId = req.user?._id;
  if (!userId) return res.status(401).json({ error: "Not authorized" });

  try {
    // Obtener mascotas para borrar sus imágenes antes
    const pets = await petModel.find({ userId });
    const paths = pets
      .map((p) => p.avatarPublicId)
      .filter((p): p is string => !!p);

    if (paths.length > 0) {
      const { error } = await supabase.storage.from(BUCKET_NAME).remove(paths);
      if (error) {
        console.warn("⚠️ Error eliminando imágenes:", error.message);
      }
    }

    const result = await petModel.deleteMany({ userId });
    res.json(result);
  } catch (err) {
    const error = err as Error;
    if (error.name === "ValidationError")
      return res.status(400).json({ error: error.message });
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const editPet = async (req: IUserRequest, res: Response) => {
  const { id } = req.params;
  const userId = req.user?._id;
  const { name, breed, type, age, sex, castrated, birthDate, weight } = req.body;

  if (!id) return res.status(400).json({ error: "ID es requerido" });
  if (!userId) return res.status(401).json({ error: "Not authorized" });

  
  let normalizedSex = sex;
  if (sex === "male" || sex === "masculino") normalizedSex = "male";
  else if (sex === "female" || sex === "femenino") normalizedSex = "female";

  if (sex && !["male", "female"].includes(normalizedSex)) {
    return res
      .status(400)
      .json({ error: 'Sex must be "male" or "female"' });
  }

  try {
    const savePet = await petModel.findOneAndUpdate(
      { _id: id, userId },
      { name, breed, type, age, sex: normalizedSex, castrated, birthDate, weight },
      { new: true, runValidators: true }
    );

    if (!savePet) return res.status(404).json({ error: "Pet not found" });

    res.json(savePet);
  } catch (err) {
    const error = err as Error;
    if (error.name === "ValidationError")
      return res.status(400).json({ error: error.message });
    return res.status(500).json({ error: "Internal server error" });
  }
};