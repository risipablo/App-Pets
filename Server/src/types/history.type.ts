import { Types } from "mongoose";

export type HistorialTipo =
    | "consulta"
    | "vacuna"
    | "cirugia"
    | "pastilla"
    | "pipeta"
    | "desparasitacion"
    | "control"
    | "otro";

export interface IHistorial {
    userId: Types.ObjectId;
    petId: Types.ObjectId;
    tipo: HistorialTipo;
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