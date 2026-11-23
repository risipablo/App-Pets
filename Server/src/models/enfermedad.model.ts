import mongoose, { Schema, model } from "mongoose";
import { IEnfermedad } from "../types/enfermedad.type";

const enfermedadSchema = new Schema<IEnfermedad>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
        petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true, index: true },
        nombre: { type: String, required: true, trim: true },
        descripcion: { type: String, trim: true },
        fechaDiagnostico: { type: Date, required: true, default: Date.now },
        gravedad: { type: String, enum: ["leve", "moderada", "grave"], required: true },
        estado: { type: String, enum: ["activa", "en_tratamiento", "recuperada", "cronica"], required: true, default: "activa" },
        medicamentos: [{ type: String, trim: true }],
        veterinario: { type: String, trim: true },
        notas: { type: String, trim: true },
        archivos: [{ type: String }],
    },
    { timestamps: true }
);

enfermedadSchema.index({ petId: 1, fechaDiagnostico: -1 });
enfermedadSchema.index({ userId: 1, petId: 1 });

export default model<IEnfermedad>("Enfermedad", enfermedadSchema);