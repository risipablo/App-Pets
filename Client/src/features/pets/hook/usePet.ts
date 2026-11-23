import { useCallback, useEffect, useState } from "react";
import type { IPet, PetFormData } from "../types/pet.type";
import axiosInstance from "../../../utils/axiosIntance";
import { toast } from "react-hot-toast";

const TOAST_CONFIG = {
    position: 'top-center' as const,
    duration: 1500
};

export const usePet = () => {
    const [pet, setPet] = useState<IPet[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState<string | null>(null);

    const fetchPets = useCallback(async () => {
        try {
            const response = await axiosInstance.get('/api/pet');
            setPet(response.data);
        } catch (error) {
            console.error(error);
            toast.error('Error cargando mascotas', TOAST_CONFIG);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            setLoading(false);
            return;
        }
        fetchPets();
    }, [fetchPets]);

    const addPet = useCallback(async (petFormData: PetFormData) => {
        if (!petFormData.name || !petFormData.type || !petFormData.sex || !petFormData.castrated) {
            toast.error('Todos los campos requeridos', TOAST_CONFIG);
            return null;
        }

        try {
            const response = await axiosInstance.post('/api/pet', petFormData);
            setPet(prev => [...prev, response.data]);
            toast.success('Mascota agregada con éxito', TOAST_CONFIG);
            return response.data as IPet;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            const msg = err?.response?.data?.error || 'Error agregando mascota';
            toast.error(msg, TOAST_CONFIG);
            return null;
        }
    }, []);

    const editPet = useCallback(async (id: string, petFormData: PetFormData) => {
        try {
            const response = await axiosInstance.put(`/api/pet/${id}`, petFormData);
            setPet(prev => prev.map(p => p._id === id ? response.data : p));
            toast.success('Mascota actualizada', TOAST_CONFIG);
            return response.data as IPet;
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            const msg = err?.response?.data?.error || 'Error editando mascota';
            toast.error(msg, TOAST_CONFIG);
            return null;
        }
    }, []);

    const deletePet = useCallback(async (id: string) => {
        try {
            await axiosInstance.delete(`/api/pet/${id}`);
            setPet(prev => prev.filter(p => p._id !== id));
            toast.success('Mascota eliminada', TOAST_CONFIG);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            const msg = err?.response?.data?.error || 'Error eliminando mascota';
            toast.error(msg, TOAST_CONFIG);
        }
    }, []);

    const uploadPetImage = useCallback(async (petId: string, file: File) => {
        const formData = new FormData();
        formData.append('image', file);

        setUploading(petId);
        try {
            const response = await axiosInstance.post(
                `/api/pet/${petId}/image`,
                formData,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );
            setPet(prev => prev.map(p =>
                p._id === petId
                    ? { ...p, avatarUrl: response.data.avatarUrl, avatarPublicId: response.data.avatarPublicId }
                    : p
            ));
            toast.success('Foto actualizada', TOAST_CONFIG);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            const msg = err?.response?.data?.error || 'Error subiendo imagen';
            toast.error(msg, TOAST_CONFIG);
        } finally {
            setUploading(null);
        }
    }, []);

    const deletePetImage = useCallback(async (petId: string) => {
        try {
            await axiosInstance.delete(`/api/pet/${petId}/image`);
            setPet(prev => prev.map(p =>
                p._id === petId ? { ...p, avatarUrl: null, avatarPublicId: null } : p
            ));
            toast.success('Foto eliminada', TOAST_CONFIG);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            const msg = err?.response?.data?.error || 'Error eliminando imagen';
            toast.error(msg, TOAST_CONFIG);
        }
    }, []);

    return {
        pet,
        loading,
        uploading,
        addPet,
        editPet,
        deletePet,
        uploadPetImage,
        deletePetImage,
        refetch: fetchPets,
    };
};