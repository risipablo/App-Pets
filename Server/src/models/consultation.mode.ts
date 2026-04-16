import mongoose, { Schema } from "mongoose";
import { IConsultation } from "../types/consultation.type";

const ConsultationSchema = new Schema<IConsultation>({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: { type: String, enum: ['pendiente', 'responder', 'resuelto'], default: 'pendiente' },
    response: { type: String }
  }, { timestamps: true });
  
  export default mongoose.model<IConsultation>('Consultation', ConsultationSchema);