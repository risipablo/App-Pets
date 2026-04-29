// Diagnostico

import { Types } from "mongoose";

export interface IDisease{
    petId: Types.ObjectId;
    name: string;
    status: 'activo' | 'completado' | 'tratamiento' | 'fallido';
    diagnosisDate: Date;
    recoveryDate?: Date;
    treatment?: string;
    notes?: string;
    createdAt: Date;
}