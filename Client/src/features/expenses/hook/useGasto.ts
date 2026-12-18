/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosIntance";
import { toast } from "react-hot-toast";
import type { IGasto, GastoFormData, GastoResumen } from "../types/gasto.type";

const TOAST_CONFIG = { position: "top-center" as const, duration: 2000 };
const EMPTY_RESUMEN: GastoResumen = {
    alimento: 0, veterinaria: 0, medicamentos: 0, juguetes: 0,
    higiene: 0, peluqueria: 0, otros: 0, total: 0,
};

const toPayload = (data: GastoFormData) => ({
    categoria: data.categoria,
    descripcion: data.descripcion,
    monto: data.monto,
    fecha: data.fecha,
    metodoPago: data.metodoPago,
});

export const useGasto = (petId: string | null, isGlobal: boolean = false) => {
    const [gastos, setGastos] = useState<IGasto[]>([]);
    const [resumen, setResumen] = useState<GastoResumen>(EMPTY_RESUMEN);
    const [loading, setLoading] = useState(true);

    const fetchGastos = useCallback(async () => {
        if (!petId && !isGlobal) {
            setGastos([]);
            setLoading(false);
            return;
        }
        try {
            setLoading(true);
            const url = isGlobal ? "/api/pet/gastos/global" : `/api/pet/${petId}/gastos`;
            const response = await axiosInstance.get(url);
            setGastos(response.data);
        } catch {
            toast.error("Error cargando gastos", TOAST_CONFIG);
        } finally {
            setLoading(false);
        }
    }, [petId, isGlobal]);

    const fetchResumen = useCallback(async () => {
        try {
            const url = isGlobal ? "/api/pet/gastos/resumen" : `/api/pet/gastos/resumen/${petId}`;
            const response = await axiosInstance.get(url);
            setResumen(response.data);
        } catch (error: any) {
            console.error("Error resumen gastos:", error?.response?.data || error.message);
        }
    }, [petId, isGlobal]);

    useEffect(() => {
        fetchGastos();
        fetchResumen();
    }, [fetchGastos, fetchResumen]);

    const addGasto = useCallback(async (formData: GastoFormData) => {
        if (!petId) return false;
        try {
            const response = await axiosInstance.post(`/api/pet/${petId}/gastos`, toPayload(formData));
            setGastos((prev) => [response.data, ...prev]);
            fetchResumen();
            toast.success("Gasto registrado", TOAST_CONFIG);
            return true;
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Error al registrar", TOAST_CONFIG);
            return false;
        }
    }, [petId, fetchResumen]);

    const editGasto = useCallback(async (id: string, formData: GastoFormData) => {
        try {
            const response = await axiosInstance.put(`/api/pet/gastos/${id}`, toPayload(formData));
            setGastos((prev) => prev.map((g) => (g._id === id ? response.data : g)));
            fetchResumen();
            toast.success("Gasto actualizado", TOAST_CONFIG);
            return true;
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Error al actualizar", TOAST_CONFIG);
            return false;
        }
    }, [fetchResumen]);

    const deleteGasto = useCallback(async (id: string) => {
        try {
            await axiosInstance.delete(`/api/pet/gastos/${id}`);
            setGastos((prev) => prev.filter((g) => g._id !== id));
            fetchResumen();
            toast.success("Gasto eliminado", TOAST_CONFIG);
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Error al eliminar", TOAST_CONFIG);
        }
    }, [fetchResumen]);

    const deleteManyGastos = useCallback(async (ids: string[]) => {
        try {
            const res = await axiosInstance.delete("/api/pet/gastos/bulk", { data: { ids } });
            setGastos((prev) => prev.filter((g) => !ids.includes(g._id)));
            fetchResumen();
            toast.success(`Se eliminaron ${res.data.deletedCount} gastos`, TOAST_CONFIG);
            return true;
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Error al eliminar", TOAST_CONFIG);
            return false;
        }
    }, [fetchResumen]);

    const deleteByFilter = useCallback(async (categoria: string) => {
        try {
            const petSegment = isGlobal ? "global" : petId;
            if (!petSegment) return false;
            const res = await axiosInstance.delete(`/api/pet/gastos/filter/${petSegment}/${categoria}`);
            setGastos((prev) => prev.filter((g) => g.categoria !== categoria));
            fetchResumen();
            toast.success(`Se eliminaron ${res.data.deletedCount} gastos de "${categoria}"`, TOAST_CONFIG);
            return true;
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Error al eliminar filtrados", TOAST_CONFIG);
            return false;
        }
    }, [petId, isGlobal, fetchResumen]);

    return {
        gastos, resumen, loading,
        addGasto, editGasto, deleteGasto,
        deleteManyGastos, deleteByFilter,
        refetch: fetchGastos,
    };
};