import { Types } from "mongoose";

export interface ILugar {
    userId: Types.ObjectId;
    nombre: string;
    categoria: 'veterinaria' | 'parque' | 'petshop' | 'peluqueria' | 'otros';
    direccion?: string;
    telefono?: string;
    petIds: Types.ObjectId[];
    notas?: string;
    createdAt?: Date;
    updatedAt?: Date;
}