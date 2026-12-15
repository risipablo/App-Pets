import { useCallback, useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosIntance";
import { toast } from "react-hot-toast";
import type { IAlimentacion, AlimentacionFormData } from "../types/alimentacion.type";

export const useAlimentacion = (petId: string | null) => {
    const [alimentaciones, setAlimentaciones] = useState<IAlimentacion[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchAlimentacion = useCallback(async () => {
        if (!petId) { setAlimentaciones([]); setLoading(false); return; }
        try {
            setLoading(true);
            const res = await axiosInstance.get(`/api/pet/${petId}/alimentacion`);
            setAlimentaciones(res.data);
        } catch { 
            toast.error('Error al cargar alimentación'); 
        } finally { 
            setLoading(false); 
        }
    }, [petId]);

    useEffect(() => { fetchAlimentacion(); }, [fetchAlimentacion]);

    const addAlimentacion = useCallback(async (data: AlimentacionFormData) => {
        if (!petId) return false;
        try {
            const res = await axiosInstance.post(`/api/pet/${petId}/alimentacion`, data);
            setAlimentaciones(prev => [res.data, ...prev]);
            toast.success('Alimento agregado');
            return true;
        } catch { 
            toast.error('Error al guardar'); 
            return false; 
        }
    }, [petId]);

    const editAlimentacion = useCallback(async (id: string, data: AlimentacionFormData) => {
        try {
            const res = await axiosInstance.put(`/api/pet/alimentacion/${id}`, data);
            setAlimentaciones(prev => prev.map(a => a._id === id ? res.data : a));
            toast.success('Alimento actualizado');
            return true;
        } catch { 
            toast.error('Error al editar'); 
            return false; 
        }
    }, []);

    const toggleAlimentacion = useCallback(async (id: string, activo: boolean) => {
        try {
            const res = await axiosInstance.patch(`/api/pet/alimentacion/${id}/toggle`, { activo });
            setAlimentaciones(prev => prev.map(a => a._id === id ? res.data : a));
            toast.success(activo ? 'Dieta activada' : 'Dieta enviada a historial');
        } catch { 
            toast.error('Error al cambiar estado'); 
        }
    }, []);

    const deleteAlimentacion = useCallback(async (id: string) => {
        try {
            await axiosInstance.delete(`/api/pet/alimentacion/${id}`);
            setAlimentaciones(prev => prev.filter(a => a._id !== id));
            toast.success('Alimento eliminado');
        } catch { 
            toast.error('Error al eliminar'); 
        }
    }, []);

    return { alimentaciones, loading, addAlimentacion, editAlimentacion, toggleAlimentacion,deleteAlimentacion };
};