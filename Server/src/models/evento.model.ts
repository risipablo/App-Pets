import mongoose, { Schema, model } from "mongoose";
import { IEvento } from "../types/evento.type";

const eventoSchema = new Schema<IEvento>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
        petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true, index: true },
        titulo: { type: String, required: true, trim: true },
        descripcion: { type: String, trim: true },
        fechaInicio: { type: Date, required: true, index: true },
        fechaFin: { type: Date, default: null },
        todoElDia: { type: Boolean, default: false },
        categoria: {
            type: String,
            enum: ["consulta", "tratamiento", "medicamento", "vacuna", "alimento", "caducidad", "otro"],
            required: true
        },
        completado: { type: Boolean, default: false },
    },
    { timestamps: true }
);

eventoSchema.index({ petId: 1, fechaInicio: 1 });
eventoSchema.index({ userId: 1, fechaInicio: 1 });

export default model<IEvento>("Evento", eventoSchema);