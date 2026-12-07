import { useEffect, useState } from "react";
import {config}from "../src/config/index"
import axios from "axios";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import LoginComponent from "./features/auth/pages/loginComponent";
import RegisterComponent from "./features/auth/pages/registerComponent";
import { Navbar } from "./components/layout/navbar";
import { PetProvider } from "./features/enfermedades/context/petContext";
import { HistorialProvider } from "./features/medical/context/historialContext";
import "./style/secciones.css"


const serverFront = config.Api


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const [ ,setLoading] = useState<boolean>(true)

  useEffect(() => {
    const token = localStorage.getItem('token')

    if(!token){
      setIsAuthenticated(false)
      setLoading(false)
      return
    }

    const validateToken = async () => {
      try{
        await axios.get(`${serverFront}/api/auth/validate-token`,{
          headers:{
            Authorization: `Bearer ${token}`
          },
          withCredentials:true
        })
        setIsAuthenticated(true)
      } catch (error){
        localStorage.removeItem('token')
        setIsAuthenticated(false)
        console.error(error)
      } finally{
        setLoading(false)
      }
    }
    validateToken()
  },[])

  return (
    <BrowserRouter> 
    {
      isAuthenticated ? (
        <PetProvider>
          <HistorialProvider>
            <Navbar/>
            <Home isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated}/>
          </HistorialProvider>
        </PetProvider>
        
      ) : (
        
        <Routes>
          
          <Route path="/login" element={<LoginComponent setIsAuthenticated={setIsAuthenticated} isAuthenticated={null} />} />
          <Route path="/register" element={<RegisterComponent setIsAuthenticated={setIsAuthenticated} isAuthenticated={null} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
          
        </Routes>
        
      )
    }
    </BrowserRouter>
  )
}

export default App
