import { Types } from "mongoose";
import { IUser } from "./user.type";

export interface IPet{
    userId?: Types.ObjectId | IUser
    name:string
    type: string
    breed: string
    age: number
    sex: 'masculino' | 'femenino'
    castrated: boolean
    birthDate?: Date
    weight?: number
    createdAt: Date
    updatedAt: Date
}