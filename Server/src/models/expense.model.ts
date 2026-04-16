import mongoose, { Schema } from "mongoose";
import { IExpense } from "../types/expense.type";


const ExpenseSchema = new Schema<IExpense>({
    petId: { type: Schema.Types.ObjectId, ref: 'Pet', required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    amount: { type: Number, required: true },
    date: { type: Date, required: true },
    notes: { type: String }
  }, { timestamps: true });
  
  export default mongoose.model<IExpense>('Expense', ExpenseSchema);