
import { EnfermedadContainer } from "../components/enfermedadContainer";
import { usePetContext } from "../context/petContext";

function EnfermedadPage() {
    const { selectedPet, loading } = usePetContext();

    return (
        <div className="container-pages">
            <h2>
                Enfermedades {selectedPet ? `de ${selectedPet.name}` : ''}
            </h2>
            {loading ? (
                <p>Cargando...</p>
            ) : (
                <EnfermedadContainer petId={selectedPet?._id ?? null} />
            )}
        </div>
    );
}

export default EnfermedadPage;