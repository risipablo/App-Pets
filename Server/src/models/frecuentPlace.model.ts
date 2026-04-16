import mongoose, { Schema } from "mongoose";
import { IFrequentPlace } from "../types/frequent.place.type";

const FrequentPlaceSchema = new Schema<IFrequentPlace>({
    petId: { type: Schema.Types.ObjectId, ref: 'Pet', required: true },
    type: { type: String, enum: ['veterinaria', 'petshop'], required: true },
    name: { type: String, required: true },
    address: { type: String, required: true },
    lastVisit: { type: Date, required: true }
  }, { timestamps: true });
  
  export default mongoose.model<IFrequentPlace>('FrequentPlace', FrequentPlaceSchema);