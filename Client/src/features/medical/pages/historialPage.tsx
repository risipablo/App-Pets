
import { HistorialContainer } from "../components/historialContainer";
import "../../../index.css";
import { usePetContext } from "../../enfermedades/context/petContext";
import { HistorialProvider } from "../context/historialContext";

function HistorialPage() {
    const { selectedPet, loading } = usePetContext();

    if (loading) return <p>Cargando...</p>;

    if (!selectedPet) {
        return (
            <div className="container-pages">
                <h2>Historial Médico</h2>
                <p>Seleccioná una mascota en el menú para ver su historial médico.</p>
            </div>
        );
    }

    return (
        <div className="container-pages">
            <h2>Historial Médico de {selectedPet.name}</h2>
            <HistorialProvider>
                <HistorialContainer />
            </HistorialProvider>
        </div>
    );
}

export default HistorialPage;