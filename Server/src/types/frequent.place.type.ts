import { Types } from "mongoose";
import { IPet } from "./pet.type";

export interface IFrequentPlace extends Document {
    petId: Types.ObjectId | IPet;
    type: 'veterinaria' | 'petshop';
    name: string;
    address: string;
    lastVisit: Date;
    createdAt: Date;
  }