import mongoose, { Schema, model } from "mongoose";
import { IGasto } from "../types/expense.type";


const gastoSchema = new Schema<IGasto>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
        petId: { type: Schema.Types.ObjectId, ref: "Pet", required: true, index: true },
        categoria: { 
            type: String, 
            enum: ["alimento", "veterinaria", "medicamentos", "juguetes", "higiene", "peluqueria", "otros"], 
            required: true 
        },
        descripcion: { type: String, required: true, trim: true },
        monto: { type: Number, required: true, min: 0 },
        fecha: { type: Date, required: true, default: Date.now },
        metodoPago: { 
            type: String, 
            enum: ["efectivo", "tarjeta", "transferencia", "otro"],
            default: "efectivo"
        },
    },
    { timestamps: true }
);

gastoSchema.index({ petId: 1, fecha: -1 });
gastoSchema.index({ userId: 1, petId: 1 });

export default model<IGasto>("Gasto", gastoSchema);