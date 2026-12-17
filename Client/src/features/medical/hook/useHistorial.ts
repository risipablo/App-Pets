/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosIntance";
import { toast } from "react-hot-toast";
import type { IHistorial, HistorialFormData, HistorialResumen } from "../types/historial.type";

const TOAST_CONFIG = { position: "top-center" as const, duration: 2000 };

const EMPTY_RESUMEN: HistorialResumen = {
    consulta: 0, vacuna: 0, cirugia: 0, pastilla: 0, pipeta: 0,
    desparasitacion: 0, control: 0, otro: 0, total: 0,
};

const toPayload = (data: HistorialFormData) => ({
    tipo: data.tipo,
    titulo: data.titulo,
    descripcion: data.descripcion || null,
    fecha: data.fecha,
    veterinario: data.veterinario || null,
    clinica: data.clinica || null,
    costo: data.costo || 0,
});

export const useHistorial = (petId: string | null) => {
    const [historial, setHistorial] = useState<IHistorial[]>([]);
    const [resumen, setResumen] = useState<HistorialResumen>(EMPTY_RESUMEN);
    const [loading, setLoading] = useState(true);

    const fetchHistorial = useCallback(async () => {
        if (!petId) {
            setHistorial([]);
            setLoading(false);
            return;
        }
        try {
            setLoading(true);
            const response = await axiosInstance.get(`/api/pet/${petId}/historial`);
            const ordenado = [...response.data].sort(
                (a: IHistorial, b: IHistorial) =>
                    new Date(a.fecha).getTime() - new Date(b.fecha).getTime()
            );
            setHistorial(ordenado);
        } catch {
            toast.error("Error cargando historial", TOAST_CONFIG);
        } finally {
            setLoading(false);
        }
    }, [petId]);

    const fetchResumen = useCallback(async () => {
        if (!petId) return;
        try {
            const response = await axiosInstance.get(`/api/pet/${petId}/historial/resumen`);
            setResumen(response.data);
        } catch (error: any) {
            console.error("Error GET resumen historial:", error?.response?.data || error.message);
        }
    }, [petId]);

    useEffect(() => {
        fetchHistorial();
        fetchResumen();
    }, [fetchHistorial, fetchResumen]);

    const addHistorial = useCallback(async (formData: HistorialFormData) => {
        if (!petId) return false;
        try {
            const response = await axiosInstance.post(`/api/pet/${petId}/historial`, toPayload(formData));
            setHistorial((prev) =>
                [...prev, response.data].sort(
                    (a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime()
                )
            );
            fetchResumen();
            toast.success("Registro guardado", TOAST_CONFIG);
            return true;
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Error al guardar", TOAST_CONFIG);
            return false;
        }
    }, [petId, fetchResumen]);

    const editHistorial = useCallback(async (id: string, formData: HistorialFormData) => {
        try {
            const response = await axiosInstance.put(`/api/pet/historial/${id}`, toPayload(formData));
            setHistorial((prev) =>
                prev
                    .map((h) => (h._id === id ? response.data : h))
                    .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime())
            );
            fetchResumen();
            toast.success("Registro actualizado", TOAST_CONFIG);
            return true;
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Error al actualizar", TOAST_CONFIG);
            return false;
        }
    }, [fetchResumen]);

    const deleteHistorial = useCallback(async (id: string) => {
        try {
            await axiosInstance.delete(`/api/pet/historial/${id}`);
            setHistorial((prev) => prev.filter((h) => h._id !== id));
            fetchResumen();
            toast.success("Registro eliminado", TOAST_CONFIG);
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Error al eliminar", TOAST_CONFIG);
        }
    }, [fetchResumen]);

    const deleteManyHistorial = useCallback(async (ids: string[]) => {
        try {
            const res = await axiosInstance.delete(`/api/pet/historial/bulk`, { data: { ids } });
            setHistorial((prev) => prev.filter((h) => !ids.includes(h._id)));
            fetchResumen();
            toast.success(`Se eliminaron ${res.data.deletedCount} registros`, TOAST_CONFIG);
            return true;
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Error al eliminar", TOAST_CONFIG);
            return false;
        }
    }, [fetchResumen]);

    const deleteByFilter = useCallback(async (tipo: string) => {
        if (!petId) return false;
        try {
            const res = await axiosInstance.delete(`/api/pet/${petId}/historial/filter/${tipo}`);
            setHistorial((prev) => prev.filter((h) => h.tipo !== tipo));
            fetchResumen();
            toast.success(`Se eliminaron ${res.data.deletedCount} registros de "${tipo}"`, TOAST_CONFIG);
            return true;
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Error al eliminar filtrados", TOAST_CONFIG);
            return false;
        }
    }, [petId, fetchResumen]);

    return {
        historial, resumen, loading,
        addHistorial, editHistorial, deleteHistorial,
        deleteManyHistorial, deleteByFilter,
        refetch: fetchHistorial,
    };
};