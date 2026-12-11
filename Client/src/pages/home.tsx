import { Navigate, Route, Routes } from "react-router-dom";
import type { AuthenticatedProps } from "../types/authenticated.types";
import LoginComponent from "../features/auth/pages/loginComponent";
import RegisterComponent from "../features/auth/pages/registerComponent";
import PetPage from "../features/pets/pages/petPage";
import EnfermedadPage from "../features/enfermedades/page/enfermedadPage";
import HistorialPage from "../features/medical/pages/historialPage";
import GastoPage from "../features/expenses/pages/gastoPage";
import EventoPage from "../features/calendar/pages/eventoPage";
import DashboardPage from "../features/dashboard/pages/dashboardPage";
import AlimentacionPage from "../features/alimentacion/pages/alimentacionPage";
import { LugarPage } from "../features/places/pages/lugarPage";
import RacionPage from "../features/racion/racionPage";

function Home({isAuthenticated, setIsAuthenticated}:AuthenticatedProps){
    if(!isAuthenticated){
        return <Navigate to="/login" replace/>
    }


    return(
        <>
            <Routes>
                <Route path='/' element={isAuthenticated ? <Navigate to="/dashboard" replace/> : <LoginComponent setIsAuthenticated={setIsAuthenticated} isAuthenticated={null} />} />
                <Route path="/register" element={isAuthenticated ? <RegisterComponent setIsAuthenticated={setIsAuthenticated} isAuthenticated={null} /> : <Navigate to='/' replace />}/>
                <Route path='/dashboard' element={isAuthenticated ? <DashboardPage/> : <Navigate to='/' replace />}/>
                <Route path='/pet' element={isAuthenticated ? <PetPage/> : <Navigate to='/' replace />}/>
                <Route path='/places' element={isAuthenticated ? <LugarPage/> : <Navigate to='/' replace />}/>
                <Route path="/food" element={isAuthenticated ? <AlimentacionPage /> : <Navigate to='/' replace />}/>
                <Route path='/healts' element={isAuthenticated ? <EnfermedadPage/> : <Navigate to='/' replace />}/>
                <Route path='/historial' element={isAuthenticated ? <HistorialPage/> : <Navigate to='/' replace />}/>
                <Route path='/spend' element={isAuthenticated ? <GastoPage/> : <Navigate to='/' replace />}/>
                <Route path='/calendar' element={isAuthenticated ? <EventoPage/> : <Navigate to='/' replace />}/>
                <Route path='/racion' element={isAuthenticated ? <RacionPage/> : <Navigate to='/' replace />}/>
                <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/"} replace/>}/>
            </Routes>
        </>
    )
}

export default Home