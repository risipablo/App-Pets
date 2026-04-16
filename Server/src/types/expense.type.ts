import { Types } from "mongoose";
import { IPet } from "./pet.type";


export interface IExpense {
    petId: Types.ObjectId | IPet;
    category: string
    description: string;
    amount: number;
    date: Date;
    notes?: string;
    createdAt: Date;
  }