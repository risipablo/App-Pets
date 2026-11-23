import { Types } from "mongoose";
import { IUser } from "./user.type";

export interface IPet {
    userId?: Types.ObjectId | IUser;
    name: string;
    type: string;
    breed: string;
    age: number;
    sex: string;
    castrated: string;
    birthDate?: Date;
    weight?: number;
    avatarUrl?: string | null;
    avatarPublicId?: string | null;
    createdAt: Date;
    updatedAt: Date;
}