// import mongoose, { Schema } from "mongoose";
// import { IFeedingChecklist } from "../types/feeding.list.type";

// const FeedingChecklistSchema = new Schema<IFeedingChecklist>({
//     petId: { type: Schema.Types.ObjectId, ref: 'Pet', required: true },
//     date: { type: Date, required: true, unique: true },
//     fed: { type: Boolean, default: false }
//   }, { timestamps: true });
  
//   export default mongoose.model<IFeedingChecklist>('FeedingChecklist', FeedingChecklistSchema);