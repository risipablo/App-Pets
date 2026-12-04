export interface IAlimentacion {
    _id: string;
    petId: string;
    marca: string;
    tipo: 'seco' | 'humedo' | 'mixto' | 'barf';
    kilos:string
    cantidadGramos: number;
    vecesAlDia: number;
    notas?: string;
    activo: boolean;
    createdAt?: string;
}

export interface AlimentacionFormData {
    marca: string;
    tipo: 'seco' | 'humedo' | 'mixto' | 'barf' | '';
    kilos:string
    cantidadGramos: number;
    vecesAlDia: number;
    notas: string;
}