/* eslint-disable @typescript-eslint/no-explicit-any */
export interface DashboardGlobal {
    totalGastosPeriodo: number;
    eventosProximosCount: number;
    enfermedadesActivasCount: number;
    archivosCount: number;
}

export interface DashboardMascota {
    pet: {
        _id: string;
        name: string;
        type: string;
        avatarUrl?: string;
        age: number;
    };
    gastoPeriodo: number;
    eventosProximos: any[];
    enfermedadesActivas: any[];
    historialReciente: any[];
}

export interface TimelineItem {
    tipo: 'evento' | 'gasto';
    titulo: string;
    fecha: string;
    petName: string;
}

export interface IDashboard {
    global: DashboardGlobal;
    porMascota: DashboardMascota[];
    proximosEventos: any[];
    timeline: TimelineItem[];
}