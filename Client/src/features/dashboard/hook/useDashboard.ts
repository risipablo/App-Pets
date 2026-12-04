import { useEffect, useState, useCallback } from "react";
import axiosInstance from "../../../utils/axiosIntance";
import type { IDashboard } from "../types/dashboard.type";

export const useDashboard = (filtro: string, petId: string | null) => {
    const [data, setData] = useState<IDashboard | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            let url = `/api/dashboard?filtro=${filtro}`;
            if (petId) url += `&petId=${petId}`;
            
            const res = await axiosInstance.get(url);
            setData(res.data);
        } catch (error) {
            console.error("Error cargando dashboard", error);
        } finally {
            setLoading(false);
        }
    }, [filtro, petId]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return { data, loading, refetch: fetchData };
};