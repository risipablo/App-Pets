import mongoose, { Schema } from "mongoose";
import { ICalendarEvent } from "../types/calendar.events.type";

const CalendarEventSchema = new Schema<ICalendarEvent>({
    petId: { type: Schema.Types.ObjectId, ref: 'Pet', required: true },
    title: { type: String, required: true },
    type: { type: String, required: true },
    priority: {type:String, enum:['alta', 'media', 'baja'], default:'media'},
    date: { type: Date, required: true },
    time: { type: String },
    reminder24h: { type: Boolean, default: false },
    reminder1h: { type: Boolean, default: false },
    completed: { type: Boolean, default: false },
    notes: { type: String }
  }, { timestamps: true });
  
  export default mongoose.model<ICalendarEvent>('CalendarEvent', CalendarEventSchema);