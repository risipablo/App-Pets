import { Types } from "mongoose";

export interface IGasto {
    userId: Types.ObjectId;
    petId: Types.ObjectId;
    categoria: 'alimento' | 'veterinaria' | 'medicamentos' | 'juguetes' | 'higiene' | 'peluqueria' | 'otros';
    descripcion: string;
    monto: number;
    fecha: Date;
    metodoPago?: 'efectivo' | 'tarjeta' | 'transferencia' | 'otro';
    createdAt?: Date;
    updatedAt?: Date;
}