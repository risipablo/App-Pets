import { Types } from "mongoose";
import { IPet } from "./pet.type";

export interface IFile extends Document {
    petId: Types.ObjectId | IPet;
    fileName: string;
    fileUrl: string;
    fileType: string;
    size: number;
    description?: string;
    createdAt: Date;
  }