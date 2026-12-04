import mongoose, { Schema, model } from "mongoose";
import { ILugar } from "../types/places.type";


const lugarSchema = new Schema<ILugar>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
        nombre: { type: String, required: true, trim: true },
        categoria: { type: String, enum: ["veterinaria", "parque", "petshop", "peluqueria", "otros"], required: true },
        direccion: { type: String, trim: true },
        telefono: { type: String, trim: true },
        petIds: [{ type: Schema.Types.ObjectId, ref: "Pet" }],
        notas: { type: String, trim: true }
    },
    { timestamps: true }
);

export default model<ILugar>("Lugar", lugarSchema);