import { useState } from "react";
import type { UseAuthReturn } from "../../../types/authenticated.types";
import { useNavigate } from "react-router-dom";
import type { LoginData, RegisterData } from "../types/type.auth";
import authservice from "../service/authService";

export const UseAuth = ():UseAuthReturn => {

    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string>('')
    const [success, setSuccess] = useState<string>('')

    const navigate = useNavigate()

    const register = async (userData: RegisterData): Promise<void> => {
        setLoading(true)
        setError('')
        setSuccess('')

        try{
            const data = await authservice.register(userData)
            setSuccess(data.message || 'Registro exitoso. Por favor verifica tu email.');
            setTimeout(() => navigate('/login'),3000)
        } catch(err){
            setError((err as Error).message)
            throw err    
        } finally {
            setLoading(false)
        }
    }

    const login = async(credentials: LoginData) : Promise<void> =>{
        setLoading(true)
        setError('')

        try{
            const data = await authservice.Login(credentials)
            setSuccess(data.message || 'Login exitoso')
            
            setTimeout(() => {
               navigate('/dashboard') 
            }, 1000);

        } catch (err){
            setError((err as Error).message)
            throw err
        } finally {
            setLoading(false)
        }
    }

    return{
        loading,
        login,
        setLoading,
        error,
        success,
        register,
        
    }
}