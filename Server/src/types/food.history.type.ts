import { Types } from "mongoose";
import { IPet } from "./pet.type";

export interface IFoodHistory {
    petId: Types.ObjectId | IPet;
    brand: string;
    isCurrent: boolean;
    startDate: Date;
    endDate?: Date;
    symptoms?: string; // sintomas
    liked?: boolean;
    notes?: string;
    createdAt: Date;
  }