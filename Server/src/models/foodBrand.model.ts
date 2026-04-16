// Seccion de marcas, componente publico

import mongoose, { Schema } from "mongoose";
import { IFoodBrand } from "../types/food.brand.type";

const FoodBrandSchema = new Schema<IFoodBrand>({
    name: { type: String, required: true, unique: true },
    proteinQuality: { type: Number, min: 1, max: 10, required: true },
    specialty: { type: String },
    description: { type: String, required: true }
  }, { timestamps: true });
  
  export default mongoose.model<IFoodBrand>('FoodBrand', FoodBrandSchema);