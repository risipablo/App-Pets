import { Types } from "mongoose";
import { IPet } from "./pet.type";

export interface ICalendarEvent {
    petId: Types.ObjectId | IPet;
    title: string;
    type: string;
    priority:'alta' | 'media' | 'baja'
    date: Date;
    time?: string;
    reminder24h: boolean;
    reminder1h: boolean;
    completed: boolean;
    notes?: string;
    createdAt: Date;
  }