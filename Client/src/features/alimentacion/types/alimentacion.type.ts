export interface IAlimentacion {
    [x: string]: unknown;
    _id: string;
    petId: string;
    marca: string;
    tipo: 'seco' | 'humedo' | 'mixto' | 'barf';
    kilos: string;
    cantidadGramos: number;
    vecesAlDia: number;
    notas?: string;
    createdAt?: string;
}

export interface AlimentacionFormData {
    marca: string;
    tipo: 'seco' | 'humedo' | 'mixto' | 'barf' | '';
    kilos: string;
    cantidadGramos: number;
    vecesAlDia: number;
    notas: string;
}