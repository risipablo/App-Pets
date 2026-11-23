import { Types } from "mongoose";

export interface IHistorial {
    userId: Types.ObjectId;
    petId: Types.ObjectId;
    tipo: 'consulta' | 'vacuna' | 'cirugia' | 'desparasitacion' | 'control' | 'otro';
    titulo: string;
    descripcion?: string;
    fecha: Date;
    veterinario?: string;
    clinica?: string;
    costo?: number;
    archivos?: string[];
    createdAt?: Date;
    updatedAt?: Date;
}