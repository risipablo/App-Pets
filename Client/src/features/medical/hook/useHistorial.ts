/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosIntance";
import { toast } from "react-hot-toast";
import type { IHistorial, HistorialFormData, HistorialResumen } from "../types/historial.type";

const TOAST_CONFIG = { position: 'top-center' as const, duration: 2000 };
const EMPTY_RESUMEN: HistorialResumen = { consulta: 0, vacuna: 0, cirugia: 0, desparasitacion: 0, control: 0, otro: 0, total: 0 };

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
            setHistorial(response.data);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error: any) {
            toast.error('Error cargando historial', TOAST_CONFIG);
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
            setHistorial((prev) => [response.data, ...prev]);
            fetchResumen();
            toast.success('Registro guardado', TOAST_CONFIG);
            return true;
        } catch (err: any) {
            toast.error(err?.response?.data?.error || 'Error al guardar', TOAST_CONFIG);
            return false;
        }
    }, [petId, fetchResumen]);

    const editHistorial = useCallback(async (id: string, formData: HistorialFormData) => {
        try {
            const response = await axiosInstance.put(`/api/pet/historial/${id}`, toPayload(formData));
            setHistorial((prev) => prev.map((h) => (h._id === id ? response.data : h)));
            fetchResumen();
            toast.success('Registro actualizado', TOAST_CONFIG);
            return true;
        } catch (err: any) {
            toast.error(err?.response?.data?.error || 'Error al actualizar', TOAST_CONFIG);
            return false;
        }
    }, [fetchResumen]);

    const deleteHistorial = useCallback(async (id: string) => {
        try {
            await axiosInstance.delete(`/api/pet/historial/${id}`);
            setHistorial((prev) => prev.filter((h) => h._id !== id));
            fetchResumen();
            toast.success('Registro eliminado', TOAST_CONFIG);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            toast.error(err?.response?.data?.error || 'Error al eliminar', TOAST_CONFIG);
        }
    }, [fetchResumen]);

    return { historial, resumen, loading, addHistorial, editHistorial, deleteHistorial, refetch: fetchHistorial };
};