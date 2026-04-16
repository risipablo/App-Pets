// Alimentacion

import { Types } from "mongoose";
import { IPet } from "./pet.type";

export interface IFeedingChecklist extends Document {
    petId: Types.ObjectId | IPet;
    date: Date;
    fed: boolean;
    createdAt: Date;
  }