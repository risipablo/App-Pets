import mongoose, { Schema, model } from "mongoose";
import { IHistorial } from "../types/history.type";

const historialSchema = new Schema<IHistorial>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
        petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true, index: true },
        tipo: {
            type: String,
            enum: ["consulta", "vacuna", "cirugia", "pastilla", "pipeta", "desparasitacion", "control", "otro"],
            required: true,
        },
        titulo: { type: String, required: true, trim: true },
        descripcion: { type: String, trim: true },
        fecha: { type: Date, required: true, default: Date.now },
        veterinario: { type: String, trim: true },
        clinica: { type: String, trim: true },
        costo: { type: Number, default: 0 },
        archivos: [{ type: String }],
    },
    { timestamps: true }
);

historialSchema.index({ petId: 1, fecha: -1 });
historialSchema.index({ userId: 1, petId: 1 });

export default model<IHistorial>("Historial", historialSchema);