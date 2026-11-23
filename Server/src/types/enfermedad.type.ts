import { Types } from "mongoose";

export interface IEnfermedad {
    userId: Types.ObjectId;
    petId: Types.ObjectId;
    nombre: string;
    descripcion?: string;
    fechaDiagnostico: Date;
    gravedad: 'leve' | 'moderada' | 'grave';
    estado: 'activa' | 'en_tratamiento' | 'recuperada' | 'cronica';
    medicamentos?: string[];
    veterinario?: string;
    notas?: string;
    archivos?: string[];
    createdAt?: Date;
    updatedAt?: Date;
}