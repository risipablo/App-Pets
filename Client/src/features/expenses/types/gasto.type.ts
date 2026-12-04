export type GastoCategoria = 'alimento' | 'veterinaria' | 'medicamentos' | 'juguetes' | 'higiene' | 'peluqueria' | 'otros';
export type GastoMetodoPago = 'efectivo' | 'tarjeta' | 'transferencia' | 'otro';

export interface IGasto {
    _id: string;
    userId: string;
    petId: string | { _id: string; name: string; type: string; avatarUrl?: string };
    categoria: GastoCategoria;
    descripcion: string;
    monto: number;
    fecha: string;
    metodoPago?: GastoMetodoPago;
    createdAt?: string;
    updatedAt?: string;
}

export interface GastoFormData {
    categoria: GastoCategoria | '';
    descripcion: string;
    monto: number;
    fecha: string;
    metodoPago: GastoMetodoPago;
}

export interface GastoResumen {
    alimento: number;
    veterinaria: number;
    medicamentos: number;
    juguetes: number;
    higiene: number;
    peluqueria: number;
    otros: number;
    total: number;
}

export interface GastoRowProps {
    gastos: IGasto[];
    loading: boolean;
    isGlobal?: boolean;
    onEdit: (gasto: IGasto) => void;
    onDelete: (id: string) => void;
}