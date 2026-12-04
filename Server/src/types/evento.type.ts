import { Types } from "mongoose";

export interface IEvento {
    userId: Types.ObjectId;
    petId: Types.ObjectId;
    titulo: string;
    descripcion?: string;
    fechaInicio: Date;
    fechaFin?: Date;
    todoElDia: boolean;
    categoria: 'consulta' | 'tratamiento' | 'medicamento' | 'vacuna' | 'alimento' | 'caducidad' | 'otro';
    completado: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}