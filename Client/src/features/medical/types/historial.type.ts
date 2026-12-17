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
    _id: string;
    userId: string;
    petId: string;
    tipo: HistorialTipo;
    titulo: string;
    descripcion?: string | null;
    fecha: string;
    veterinario?: string | null;
    clinica?: string | null;
    costo?: number;
    archivos?: string[];
    createdAt?: string;
    updatedAt?: string;
}

export interface HistorialFormData {
    tipo: HistorialTipo | "";
    titulo: string;
    descripcion: string;
    fecha: string;
    veterinario: string;
    clinica: string;
    costo: number;
}

export interface HistorialResumen {
    consulta: number;
    vacuna: number;
    cirugia: number;
    pastilla: number;
    pipeta: number;
    desparasitacion: number;
    control: number;
    otro: number;
    total: number;
}

export interface HistorialRowProps {
    historial: IHistorial[];
    loading: boolean;
    onEdit: (registro: IHistorial) => void;
    onDelete: (id: string) => void;
}