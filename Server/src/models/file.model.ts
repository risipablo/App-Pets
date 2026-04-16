import mongoose, { Schema } from "mongoose";
import { IFile } from "../types/file.type";

const FileSchema = new Schema<IFile>({
    petId: { type: Schema.Types.ObjectId, ref: 'Pet', required: true },
    fileName: { type: String, required: true },
    fileUrl: { type: String, required: true },
    fileType: { type: String, required: true },
    size: { type: Number, required: true },
    description: { type: String }
  }, { timestamps: true });
  
  export default mongoose.model<IFile>('File', FileSchema);