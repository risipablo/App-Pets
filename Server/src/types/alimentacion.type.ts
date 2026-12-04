import { Types } from "mongoose";

export interface IAlimentacion {
    userId: Types.ObjectId;
    petId: Types.ObjectId;
    marca: string;
    tipo: 'seco' | 'humedo' | 'mixto' | 'barf';
    kilos:string
    cantidadGramos: number;
    vecesAlDia: number;
    notas?: string;
    activo: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}