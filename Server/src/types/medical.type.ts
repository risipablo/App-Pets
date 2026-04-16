import { Types } from "mongoose";
import { IPet } from "./pet.type";

export interface IMedicalRecord {
    petId: Types.ObjectId | IPet
    type: 'vacuna' | 'antiparasitario' | 'pipeta' | 'pastilla'
    name: string
    dateReceived: Date
    nextDose?: Date
    notes?: string
    createdAt: Date
}