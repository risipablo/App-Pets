import { Request, Response } from "express";
import { Types } from "mongoose";
import petModel from "../models/pet.model";
import supabase from "../service/supabase";
import { IUser } from "../types/user.type";

interface IUserRequest extends Request {
  user?: IUser & { _id: Types.ObjectId };
  file?: Express.Multer.File;
}

const BUCKET_NAME = process.env.SUPABASE_BUCKET || "avatars";

export const uploadPetImage = async (req: IUserRequest, res: Response) => {
  try {
    const userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }

    const { petId } = req.params;
    const file = req.file;

    if (!petId) {
      return res.status(400).json({ error: "ID de mascota requerido" });
    }

    if (!file) {
      return res.status(400).json({ error: "No se proporcionó ninguna imagen" });
    }

    const pet = await petModel.findOne({ _id: petId, userId });
    if (!pet) {
      return res
        .status(404)
        .json({ error: "Mascota no encontrada o no autorizada" });
    }

    const fileExt = file.originalname.split(".").pop()?.toLowerCase() || "jpg";
    const fileName = `${petId}-${Date.now()}.${fileExt}`;
    const filePath = `pets/${userId}/${fileName}`;

    const { error: storageError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file.buffer, {
        contentType: file.mimetype,
        upsert: true,
      });

    if (storageError) {
      return res.status(500).json({
        error: "Error subiendo imagen a Supabase",
        details: storageError.message,
      });
    }

    const { data: publicUrlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(filePath);

    if (pet.avatarPublicId) {
      await supabase.storage.from(BUCKET_NAME).remove([pet.avatarPublicId]);
    }

    pet.avatarUrl = publicUrlData.publicUrl;
    pet.avatarPublicId = filePath;
    await pet.save();

    return res.status(200).json({
      message: "Imagen de mascota subida exitosamente",
      avatarUrl: pet.avatarUrl,
      avatarPublicId: pet.avatarPublicId,
    });
  } catch (error) {
    const err = error as Error;
    return res.status(500).json({
      error: "Error interno del servidor",
      details: err.message,
    });
  }
};

export const deletePetImage = async (req: IUserRequest, res: Response) => {
  try {
    const userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }

    const { petId } = req.params;
    if (!petId) {
      return res.status(400).json({ error: "ID de mascota requerido" });
    }

    const pet = await petModel.findOne({ _id: petId, userId });
    if (!pet) {
      return res
        .status(404)
        .json({ error: "Mascota no encontrada o no autorizada" });
    }

    if (!pet.avatarPublicId) {
      return res.status(404).json({ error: "La mascota no tiene imagen" });
    }

    await supabase.storage.from(BUCKET_NAME).remove([pet.avatarPublicId]);

    pet.avatarUrl = null;
    pet.avatarPublicId = null;
    await pet.save();

    return res.status(200).json({ message: "Imagen eliminada exitosamente" });
  } catch (error) {
    const err = error as Error;
    return res.status(500).json({ error: err.message });
  }
};

export const getPetImage = async (req: IUserRequest, res: Response) => {
  try {
    const userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }

    const { petId } = req.params;
    const pet = await petModel
      .findOne({ _id: petId, userId })
      .select("avatarUrl avatarPublicId");

    if (!pet) {
      return res
        .status(404)
        .json({ error: "Mascota no encontrada o no autorizada" });
    }

    return res.status(200).json({
      avatarUrl: pet.avatarUrl || null,
      hasAvatar: !!pet.avatarUrl,
    });
  } catch (error) {
    const err = error as Error;
    return res.status(500).json({ error: err.message });
  }
};