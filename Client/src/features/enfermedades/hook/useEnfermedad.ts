import { useCallback, useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosIntance";
import { toast } from "react-hot-toast";
import type { IEnfermedad, EnfermedadFormData, EnfermedadResumen } from "../types/enfermedades.type";

const TOAST_CONFIG = { position: 'top-center' as const, duration: 2000 };
const EMPTY_RESUMEN: EnfermedadResumen = { activa: 0, en_tratamiento: 0, recuperada: 0, cronica: 0, total: 0 };

const toPayload = (data: EnfermedadFormData) => ({
    nombre: data.nombre,
    descripcion: data.descripcion || null,
    fechaDiagnostico: data.fechaDiagnostico,
    gravedad: data.gravedad,
    estado: data.estado,
    medicamentos: data.medicamentos ? data.medicamentos.split(',').map((m) => m.trim()).filter(Boolean) : [],
    veterinario: data.veterinario || null,
    notas: data.notas || null,
});

export const useEnfermedad = (petId: string | null) => {
    const [enfermedades, setEnfermedades] = useState<IEnfermedad[]>([]);
    const [resumen, setResumen] = useState<EnfermedadResumen>(EMPTY_RESUMEN);
    const [loading, setLoading] = useState(true);

    const fetchEnfermedades = useCallback(async () => {
        if (!petId) {
            setEnfermedades([]);
            setLoading(false);
            return;
        }
        try {
            setLoading(true);
            const response = await axiosInstance.get(`/api/pet/${petId}/enfermedades`);
            setEnfermedades(response.data);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.error("Error GET enfermedades:", error?.response?.data || error.message);
            toast.error('Error cargando enfermedades', TOAST_CONFIG);
        } finally {
            setLoading(false);
        }
    }, [petId]);

    const fetchResumen = useCallback(async () => {
        if (!petId) return;
        try {
            const response = await axiosInstance.get(`/api/pet/${petId}/enfermedades/resumen`);
            setResumen(response.data);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.error("Error GET resumen:", error?.response?.data || error.message);
        }
    }, [petId]);

    useEffect(() => {
        fetchEnfermedades();
        fetchResumen();
    }, [fetchEnfermedades, fetchResumen]);

    const addEnfermedad = useCallback(async (formData: EnfermedadFormData) => {
        if (!petId) {
            toast.error("No hay una mascota seleccionada", TOAST_CONFIG);
            return false;
        }
        
        try {
            const payload = toPayload(formData);
            console.log("Enviando a POST:", payload); 
            
            const response = await axiosInstance.post(`/api/pet/${petId}/enfermedades`, payload);
            setEnfermedades((prev) => [response.data, ...prev]);
            fetchResumen();
            toast.success('Enfermedad registrada', TOAST_CONFIG);
            return true;
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            console.error("Error POST:", err?.response?.data || err.message);
            toast.error(err?.response?.data?.error || 'Error al registrar', TOAST_CONFIG);
            return false;
        }
    }, [petId, fetchResumen]);

    const editEnfermedad = useCallback(async (id: string, formData: EnfermedadFormData) => {
        try {
            const payload = toPayload(formData);
            console.log("Enviando a PUT:", payload); // <-- Para debug en consola
            
            const response = await axiosInstance.put(`/api/pet/enfermedades/${id}`, payload);
            setEnfermedades((prev) => prev.map((e) => (e._id === id ? response.data : e)));
            fetchResumen();
            toast.success('Enfermedad actualizada', TOAST_CONFIG);
            return true;
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            console.error("Error PUT:", err?.response?.data || err.message);
            toast.error(err?.response?.data?.error || 'Error al actualizar', TOAST_CONFIG);
            return false;
        }
    }, [fetchResumen]);

    const deleteEnfermedad = useCallback(async (id: string) => {
        try {
            await axiosInstance.delete(`/api/pet/enfermedades/${id}`);
            setEnfermedades((prev) => prev.filter((e) => e._id !== id));
            fetchResumen();
            toast.success('Enfermedad eliminada', TOAST_CONFIG);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            console.error("Error DELETE:", err?.response?.data || err.message);
            toast.error(err?.response?.data?.error || 'Error al eliminar', TOAST_CONFIG);
        }
    }, [fetchResumen]);

    return { enfermedades, resumen, loading, addEnfermedad, editEnfermedad, deleteEnfermedad, refetch: fetchEnfermedades };
};