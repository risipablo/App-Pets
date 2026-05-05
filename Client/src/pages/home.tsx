import { Navigate, Route, Routes } from "react-router-dom";
import type { AuthenticatedProps } from "../types/authenticated.types";
import LoginComponent from "../features/auth/pages/loginComponent";
import RegisterComponent from "../features/auth/pages/registerComponent";

function Home({isAuthenticated, setIsAuthenticated}:AuthenticatedProps){
    if(!isAuthenticated){
        return <Navigate to="/login" replace/>
    }


    return(
        <>
            <Routes>
                <Route path='/' element={isAuthenticated ? <Navigate to="/dashboard" replace/> : <LoginComponent setIsAuthenticated={setIsAuthenticated} isAuthenticated={null} />} />
                <Route path="/register" element={isAuthenticated ? <RegisterComponent setIsAuthenticated={setIsAuthenticated} isAuthenticated={null} /> : <Navigate to='/' replace />}/>
                <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/"} replace/>}/>
            </Routes>
        </>
    )
}

export default Home