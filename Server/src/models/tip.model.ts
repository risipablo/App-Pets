import mongoose, { Schema } from "mongoose";
import { ITip } from "../types/tip.type";

const TipSchema = new Schema<ITip>({
    category: { type: String, enum: ['food', 'health', 'medication', 'behavior', 'general'], required: true },
    title: { type: String, required: true },
    content: { type: String, required: true }
  }, { timestamps: true });
  
  export default mongoose.model<ITip>('Tip', TipSchema);