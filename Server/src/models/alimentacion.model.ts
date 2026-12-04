import mongoose, { Schema, model } from "mongoose";
import { IAlimentacion } from "../types/alimentacion.type";

const alimentacionSchema = new Schema<IAlimentacion>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
        petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true, index: true },
        marca: { type: String, required: true, trim: true },
        kilos: { type: String, required: true, trim: true },
        tipo: { type: String, enum: ["seco", "humedo", "mixto", "barf"], required: true },
        cantidadGramos: { type: Number, required: true, min: 0 },
        vecesAlDia: { type: Number, required: true, min: 1 },
        notas: { type: String, trim: true },
        activo: { type: Boolean, default: true }
    },
    { timestamps: true }
);

alimentacionSchema.index({ petId: 1, activo: 1 });

export default model<IAlimentacion>("Alimentacion", alimentacionSchema);