import type { LoginData, RegisterData } from "../features/auth/types/type.auth";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string 
}

export interface AuthenticatedProps{
    isAuthenticated: boolean | null  
    setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean | null>>  
}
  
export interface UseAuthReturn{
    loading:boolean
    setLoading: (loading: boolean) => void
    error: string
    success: string
    register: (useData : RegisterData) => Promise<void>
    login: (credentials : LoginData) => Promise<void>
  }