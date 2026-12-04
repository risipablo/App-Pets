
import { AlimentacionContainer } from "../components/alimentacionContainer";
import { usePetContext } from "../../enfermedades/context/petContext";

function AlimentacionPage() {
    const { selectedPet, loading } = usePetContext();

    if (loading) {
        return (
            <div className="container-pages">
                <p>Cargando...</p>
            </div>
        );
    }

    if (!selectedPet) {
        return (
            <div className="container-pages">
                <h2>Alimentación</h2>
                <p>Seleccioná una mascota en el menú para ver su dieta.</p>
            </div>
        );
    }

    return (
        <div className="container-pages">
            <h2>Alimentación de {selectedPet.name}</h2>
            <AlimentacionContainer petId={selectedPet._id} />
        </div>
    );
}

export default AlimentacionPage;