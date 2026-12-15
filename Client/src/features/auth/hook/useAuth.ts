/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useCallback } from "react";
import axiosInstance from "../../../utils/axiosIntance";
import type { AuthResponse, LoginData, RegisterData } from "../types/type.auth";

export const UseAuth = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const login = useCallback(async (data: LoginData): Promise<AuthResponse | null> => {
        setLoading(true);
        setError(null);
        try {
            const res = await axiosInstance.post("/api/auth/login", data, { withCredentials: true });
            if (res.data?.token) {
                localStorage.setItem("token", res.data.token);
            }
            return res.data;
        } catch (err: any) {
            setError(err?.response?.data?.error || "Error al iniciar sesión");
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const register = useCallback(async (data: RegisterData): Promise<boolean> => {
        setLoading(true);
        setError(null);
        setSuccess(null);
        try {
            const res = await axiosInstance.post("/api/auth/register", data);
            setSuccess(res.data?.message || "Registro exitoso");
            return true;
        } catch (err: any) {
            setError(err?.response?.data?.error || "Error al registrarse");
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    return { loading, error, success, login, register };
};