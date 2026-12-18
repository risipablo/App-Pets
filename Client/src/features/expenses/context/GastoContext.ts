import { createContext, createElement, useContext, type ReactNode } from "react";
import { useGasto } from "../hook/useGasto";
import type { IGasto, GastoResumen, GastoFormData } from "../types/gasto.type";

interface GastoContextValue {
    gastos: IGasto[];
    resumen: GastoResumen;
    loading: boolean;
    addGasto: (formData: GastoFormData) => Promise<boolean>;
    editGasto: (id: string, formData: GastoFormData) => Promise<boolean>;
    deleteGasto: (id: string) => Promise<void>;
    deleteManyGastos: (ids: string[]) => Promise<boolean>;
    deleteByFilter: (categoria: string) => Promise<boolean>;
    refetch: () => Promise<void>;
}

export const GastoContext = createContext<GastoContextValue | undefined>(undefined);

export const GastoProvider = ({ petId, isGlobal, children }: { petId: string | null; isGlobal?: boolean; children: ReactNode }) => {
    const gastoState = useGasto(petId, isGlobal);
    return createElement(
        GastoContext.Provider,
        { value: gastoState },
        children
    );
};

export const useGastoContext = () => {
    const ctx = useContext(GastoContext);
    if (!ctx) throw new Error('useGastoContext debe usarse dentro de GastoProvider');
    return ctx;
};