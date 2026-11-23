export type EnfermedadGravedad = 'leve' | 'moderada' | 'grave';
export type EnfermedadEstado = 'activa' | 'en_tratamiento' | 'recuperada' | 'cronica';

export interface IEnfermedad {
    _id: string;
    userId: string;
    petId: string;
    nombre: string;
    descripcion?: string | null;
    fechaDiagnostico: string;
    gravedad: EnfermedadGravedad;
    estado: EnfermedadEstado;
    medicamentos?: string[];
    veterinario?: string | null;
    notas?: string | null;
    archivos?: string[];
    createdAt?: string;
    updatedAt?: string;
}

export interface EnfermedadFormData {
    nombre: string;
    descripcion: string;
    fechaDiagnostico: string;
    gravedad: EnfermedadGravedad | '';
    estado: EnfermedadEstado;
    medicamentos: string;
    veterinario: string;
    notas: string;
}

export interface EnfermedadResumen {
    activa: number;
    en_tratamiento: number;
    recuperada: number;
    cronica: number;
    total: number;
}

export interface EnfermedadRowProps {
    enfermedades: IEnfermedad[];
    loading: boolean;
    onEdit: (enfermedad: IEnfermedad) => void;
    onDelete: (id: string) => void;
}