import { createContext, createElement, useContext, type ReactNode } from "react";
import { useHistorial } from "../hook/useHistorial";
import type { IHistorial, HistorialResumen, HistorialFormData } from "../types/historial.type";
import { usePetContext } from "../../enfermedades/context/petContext";

interface HistorialContextValue {
    historial: IHistorial[];
    resumen: HistorialResumen;
    loading: boolean;
    addHistorial: (formData: HistorialFormData) => Promise<boolean>;
    editHistorial: (id: string, formData: HistorialFormData) => Promise<boolean>;
    deleteHistorial: (id: string) => Promise<void>;
    deleteManyHistorial: (ids: string[]) => Promise<boolean>;
    deleteByFilter: (tipo: string) => Promise<boolean>;
    refetch: () => Promise<void>;
}

const HistorialContext = createContext<HistorialContextValue | undefined>(undefined);

export const HistorialProvider = ({ children }: { children: ReactNode }) => {
    const { selectedPet } = usePetContext();
    const petId = selectedPet?._id ?? null;
    const historialState = useHistorial(petId);

    return createElement(HistorialContext.Provider, { value: historialState }, children);
};

export const useHistorialContext = () => {
    const ctx = useContext(HistorialContext);
    if (!ctx) throw new Error("useHistorialContext debe usarse dentro de HistorialProvider");
    return ctx;
};