import mongoose, { Schema, model } from "mongoose";
import { IPet } from "../types/pet.type";

const petSchema = new Schema<IPet>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    breed: { type: String, required: true, trim: true },
    age: { type: Number, required: true },
    sex: {
      type: String,
      required: true,
      enum: ["masculino", "femenino", "male", "female"],
    },
    castrated: { type: String, required: true },
    birthDate: { type: Date, default: null },
    weight: { type: Number, default: null },
    avatarUrl: { type: String, default: null },
    avatarPublicId: { type: String, default: null },
  },
  { timestamps: true }
);

export default model<IPet>("Pet", petSchema);