import mongoose, { Schema } from "mongoose";
import { IPet } from "../types/pet.type";

const PetSchema = new Schema<IPet>({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: false },
    name: { type: String, required: true },
    type: { type: String, required: true },
    breed: { type: String, required: true },
    age: { type: Number, required: true },
    sex: { type: String, enum: ['masculino', 'femenino'], required: true },
    castrated: { type: Boolean, default: false },
    birthDate: { type: Date },
    weight: { type: Number }
  }, { timestamps: true });



export default mongoose.model<IPet>('Pet',PetSchema)