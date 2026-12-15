import type React from "react";

export interface AuthButtonProps {
    loading: boolean;
    text: string;
    type?: "button" | "submit" | "reset";
}

export interface AuthLayoutProps {
    children: React.ReactNode;
    title: string;
}

export interface PasswordInputsProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
    required?: boolean;
    delay?: number;
    name?: string;
}

export interface PasswordRequirementsProps {
    show: boolean;
    onToggle: () => void;
}

export interface RegisterData {
    email: string;
    password: string;
    name: string;
    phone?: string;
    country?: string;
    city?: string;
    birthDate?: string;
    gender?: "masculino" | "femenino" | "otro" | "prefiero_no_decir" | "";
}

export interface RegisterFromData extends RegisterData {
    confirmPassword: string;
}

export interface LoginData {
    email: string;
    password: string;
}

export interface AuthResponse {
    message?: string;
    token?: string;
    user?: {
        id: string;
        email?: string;
        name: string;
        phone?: string | null;
        country?: string | null;
        city?: string | null;
        birthDate?: string | null;
        gender?: "masculino" | "femenino" | "otro" | "prefiero_no_decir" | null;
        role?: "admin" | "user";
    };
}

export interface ApiError {
    error: string;
    response?: {
        data?: {
            error?: string;
        };
    };
    request?: unknown;
    message?: string;
}