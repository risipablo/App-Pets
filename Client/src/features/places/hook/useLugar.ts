import { useCallback, useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosIntance";
import { toast } from "react-hot-toast";
import type { ILugar, LugarFormData } from "../types/lugar.type";

export const useLugar = () => {
    const [lugares, setLugares] = useState<ILugar[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchLugares = useCallback(async () => {
        try {
            setLoading(true);
            const res = await axiosInstance.get('/api/pet/lugares');
            setLugares(res.data);
        } catch { toast.error('Error al cargar lugares'); }
        finally { setLoading(false); }
    }, []);

    useEffect(() => { fetchLugares(); }, [fetchLugares]);

    const addLugar = useCallback(async (data: LugarFormData) => {
        try {
            const res = await axiosInstance.post('/api/pet/lugares', data);
            setLugares(prev => [res.data, ...prev]);
            toast.success('Lugar agregado');
            return true;
        } catch { toast.error('Error al guardar'); return false; }
    }, []);

    const editLugar = useCallback(async (id: string, data: LugarFormData) => {
        try {
            const res = await axiosInstance.put(`/api/pet/lugares/${id}`, data);
            setLugares(prev => prev.map(l => l._id === id ? res.data : l));
            toast.success('Lugar actualizado');
            return true;
        } catch { toast.error('Error al actualizar'); return false; }
    }, []);

    const deleteLugar = useCallback(async (id: string) => {
        try {
            await axiosInstance.delete(`/api/pet/lugares/${id}`);
            setLugares(prev => prev.filter(l => l._id !== id));
            toast.success('Lugar eliminado');
        } catch { toast.error('Error al eliminar'); }
    }, []);

    return { lugares, loading, addLugar, editLugar, deleteLugar };
};