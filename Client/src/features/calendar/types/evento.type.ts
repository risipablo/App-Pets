export type EventoCategoria =
    | 'consulta'
    | 'tratamiento'
    | 'medicamento'
    | 'vacuna'
    | 'alimento'
    | 'caducidad'
    | 'otro';

export interface IEvento {
    _id: string;
    userId: string;
    petId: string | { _id: string; name: string; type: string; avatarUrl?: string };
    titulo: string;
    descripcion?: string | null;
    fechaInicio: string;
    fechaFin?: string | null;
    todoElDia: boolean;
    categoria: EventoCategoria;
    completado: boolean;
}

export interface EventoFormData {
    titulo: string;
    descripcion: string;
    fechaInicio: string;
    fechaFin: string;
    todoElDia: boolean;
    categoria: EventoCategoria | '';
    completado: boolean;
}