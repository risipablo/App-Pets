/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosIntance";
import { toast } from "react-hot-toast";
import type { IEvento, EventoFormData } from "../types/evento.type";

const TOAST_CONFIG = { position: 'top-center' as const, duration: 2000 };

const toPayload = (data: EventoFormData) => ({
    titulo: data.titulo,
    descripcion: data.descripcion || null,
    fechaInicio: data.fechaInicio,
    fechaFin: data.fechaFin || null,
    todoElDia: data.todoElDia,
    categoria: data.categoria,
});

export const useEvento = (petId: string | null, isGlobal: boolean = false) => {
    const [eventos, setEventos] = useState<IEvento[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchEventos = useCallback(async () => {
        if (!petId && !isGlobal) { setEventos([]); setLoading(false); return; }
        try {
            setLoading(true);
            const url = isGlobal ? '/api/pet/eventos/global' : `/api/pet/${petId}/eventos`;
            const res = await axiosInstance.get(url);
            setEventos(res.data);
        } catch { toast.error('Error cargando eventos', TOAST_CONFIG); }
        finally { setLoading(false); }
    }, [petId, isGlobal]);

    useEffect(() => { fetchEventos(); }, [fetchEventos]);

    const addEvento = useCallback(async (data: EventoFormData) => {
        if (!petId) return false;
        try {
            const res = await axiosInstance.post(`/api/pet/${petId}/eventos`, toPayload(data));
            setEventos(prev => [...prev, res.data]);
            toast.success('Evento creado', TOAST_CONFIG);
            return true;
        } catch (err: any) { toast.error(err?.response?.data?.error || 'Error', TOAST_CONFIG); return false; }
    }, [petId]);

    const editEvento = useCallback(async (id: string, data: EventoFormData) => {
        try {
            const res = await axiosInstance.put(`/api/pet/eventos/${id}`, toPayload(data));
            setEventos(prev => prev.map(e => e._id === id ? res.data : e));
            toast.success('Evento actualizado', TOAST_CONFIG);
            return true;
        } catch (err: any) { toast.error(err?.response?.data?.error || 'Error', TOAST_CONFIG); return false; }
    }, []);

    const deleteEvento = useCallback(async (id: string) => {
        try {
            await axiosInstance.delete(`/api/pet/eventos/${id}`);
            setEventos(prev => prev.filter(e => e._id !== id));
            toast.success('Evento eliminado', TOAST_CONFIG);
        } catch { toast.error('Error al eliminar', TOAST_CONFIG); }
    }, []);

    return { eventos, loading, addEvento, editEvento, deleteEvento, refetch: fetchEventos };
};