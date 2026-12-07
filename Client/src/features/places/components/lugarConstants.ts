import { Stethoscope, Trees, Store, Scissors, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { LugarCategoria } from "../types/lugar.type";


export const LUGAR_CATEGORIAS: Record<LugarCategoria, { label: string; tone: string; icon: LucideIcon }> = {
    veterinaria: { label: 'Veterinaria', tone: 'blue',   icon: Stethoscope },
    parque:      { label: 'Parque',      tone: 'green',  icon: Trees },
    petshop:     { label: 'Petshop',     tone: 'purple', icon: Store },
    peluqueria:  { label: 'Peluquería',  tone: 'orange', icon: Scissors },
    otros:       { label: 'Otros',       tone: 'gray',   icon: MapPin },
};

export const LUGAR_CATEGORIAS_LISTA = Object.keys(LUGAR_CATEGORIAS) as LugarCategoria[];