export type LugarCategoria = 'veterinaria' | 'parque' | 'petshop' | 'peluqueria' | 'otros';

export interface ILugar {
    _id: string;
    nombre: string;
    categoria: LugarCategoria;
    direccion?: string;
    telefono?: string;
    petIds: Array<{ _id: string, name: string, type: string, avatarUrl?: string }>;
    notas?: string;
}

export interface LugarFormData {
    nombre: string;
    categoria: LugarCategoria | '';
    direccion: string;
    telefono: string;
    petIds: string[];
    notas: string;
}