import type { EventoCategoria } from '../types/evento.type';


export const COLORES: Record<EventoCategoria, string> = {
    consulta: '#3b82f6',
    tratamiento: '#8b5cf6',
    medicamento: '#ef4444',
    vacuna: '#10b981',
    alimento: '#f59e0b',
    caducidad: '#6b7280',
    otro: '#9ca3af',
};


export const CONTRASTE: Record<EventoCategoria, string> = {
    consulta: '#ffffff',
    tratamiento: '#ffffff',
    medicamento: '#ffffff',
    vacuna: '#ffffff',
    alimento: '#111827',
    caducidad: '#ffffff',
    otro: '#111827',
};

export const CATEGORIA_LABEL: Record<EventoCategoria, string> = {
    consulta: 'Consulta',
    tratamiento: 'Tratamiento',
    medicamento: 'Medicamento',
    vacuna: 'Vacuna',
    alimento: 'Alimento',
    caducidad: 'Caducidad',
    otro: 'Otro',
};

export const CATEGORIAS = [
    'consulta', 'tratamiento', 'medicamento', 'vacuna', 'alimento', 'caducidad', 'otro'
] as const;


export const CATEGORIAS_CON_FIN: string[] = ['vacuna', 'tratamiento', 'medicamento'];