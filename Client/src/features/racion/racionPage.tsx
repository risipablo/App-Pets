import { usePetContext } from "../enfermedades/context/petContext";
import { RacCalculator } from "./racionContainer";


function RacionPage() {
    const { selectedPet } = usePetContext();

    return (
        <div className="container-pages">
            <h2>Calcular Ración {selectedPet ? `de ${selectedPet.name}` : ''}</h2>
            <p style={{ color: '#6b7280', marginBottom: 20 }}>
                Descubrí la cantidad exacta de alimento que necesita tu mascota según su peso y actividad.
            </p>
            <RacCalculator />
        </div>
    );
}

export default RacionPage;