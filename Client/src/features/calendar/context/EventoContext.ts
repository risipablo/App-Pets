import { createContext, createElement, useContext, type ReactNode } from "react";
import { useEvento } from "../hook/useEvento";
import type { IEvento, EventoFormData } from "../types/evento.type";

interface Ctx {
    eventos: IEvento[];
    loading: boolean;
    addEvento: (d: EventoFormData) => Promise<boolean>;
    editEvento: (id: string, d: EventoFormData) => Promise<boolean>;
    deleteEvento: (id: string) => Promise<void>;
    refetch: () => Promise<void>;
}

const EventoContext = createContext<Ctx | undefined>(undefined);

export const EventoProvider = ({ petId, isGlobal, children }: { petId: string | null; isGlobal?: boolean; children: ReactNode }) => {
    const state = useEvento(petId, isGlobal);
    return createElement(EventoContext.Provider, { value: state }, children);
};

export const useEventoContext = () => {
    const ctx = useContext(EventoContext);
    if (!ctx) throw new Error('useEventoContext debe usarse dentro de EventoProvider');
    return ctx;
};