
import axios, { AxiosError } from "axios";
import {config} from "../../../config/index"
import type { ApiError, AuthResponse, LoginData, RegisterData } from "../types/type.auth";

const serverFront = config.Api

class AuthService{

    async register(userData: RegisterData): Promise<AuthResponse>{
        try{
            const response = await axios.post<AuthResponse>(`${serverFront}/api/auth/register`, userData)
            return response.data
        
        } catch (err){
            this.handleError(err as AxiosError<ApiError>);
            
        }
    }
    
    async Login(credentials:LoginData): Promise<AuthResponse>{
        try{
            const response = await axios.post<AuthResponse>(`${serverFront}/api/auth/login`, credentials)

            if(response.data.token){
                localStorage.setItem('token',response.data.token)
            }

            return response.data
        } catch(error){
            this.handleError(error as AxiosError<ApiError>)
        }
    }

    getToken():string | null{
        return localStorage.getItem('token')
    }

    private handleError(error: AxiosError<ApiError>): never {
        if (error.response) {
          throw new Error(error.response.data?.error || 'Error en la solicitud');
        } else if (error.request) {
          throw new Error('El servidor no respondió. Intenta más tarde.');
        } else {
          throw new Error('Error al enviar la solicitud');
        }
    }
}

export default new AuthService()