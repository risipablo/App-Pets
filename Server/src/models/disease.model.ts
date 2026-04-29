import mongoose, { Schema } from "mongoose";
import { IDisease } from "../types/disease.type";

const DiseaseSchema = new Schema<IDisease>({
    petId: { type: Schema.Types.ObjectId, ref: 'Pet', required: true },
    name: { type: String, required: true },
    status: { type: String, enum: ['activo', 'completado', 'tratamiento', 'fallido'], default: 'activo' },
    diagnosisDate: { type: Date, required: true },
    recoveryDate: { type: Date },
    treatment: { type: String },
    notes: { type: String }
  }, { timestamps: true });
  
  export default mongoose.model<IDisease>('Disease', DiseaseSchema);