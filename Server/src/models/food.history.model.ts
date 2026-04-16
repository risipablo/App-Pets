import mongoose, { Schema } from "mongoose";
import { IFoodHistory } from "../types/food.history.type";

const FoodHistorySchema = new Schema<IFoodHistory>({
    petId: { type: Schema.Types.ObjectId, ref: 'Pet', required: true },
    brand: { type: String, required: true },
    isCurrent: { type: Boolean, default: false },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    symptoms: { type: String },
    liked: { type: Boolean },
    notes: { type: String }
  }, { timestamps: true });
  
  export default mongoose.model<IFoodHistory>('FoodHistory', FoodHistorySchema);