import mongoose, { Schema } from "mongoose";
import { IMedicalRecord } from "../types/medical.type";

const MedicalRecordSchema = new Schema<IMedicalRecord>({
    petId: { type: Schema.Types.ObjectId, ref: 'Pet', required: true },
    type: { type: String, enum: ['vacuna' , 'antiparasitario' , 'pipeta' ,'pastilla'], required: true },
    name: { type: String, required: true },
    dateReceived: { type: Date, required: true },
    nextDose: { type: Date },
    notes: { type: String }
}, { timestamps: true })

export default mongoose.model<IMedicalRecord>('MedicalRecord', MedicalRecordSchema)