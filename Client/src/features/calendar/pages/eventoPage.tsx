import { useState } from "react";
import { EventoProvider } from "../context/EventoContext";
import { EventoContainer } from "../components/eventoContainer";
import { usePetContext } from "../../enfermedades/context/petContext";
import "../style/calendario.css";

function EventoPage() {
    const { selectedPet, pets, loading } = usePetContext();
    const [modo, setModo] = useState<'individual' | 'global'>('individual');

    if (loading) {
        return <div className="container-pages evento-page"><p className="evento-page-msg">Cargando...</p></div>;
    }

    if (!selectedPet && modo === 'individual') {
        return (
            <div className="container-pages evento-page">
                <h2 className="evento-page-title">Calendario</h2>
                <p className="evento-page-msg">Seleccioná una mascota.</p>
            </div>
        );
    }

    return (
        <div className="container-pages evento-page">
            <div className="evento-page-header">
                <h2 className="evento-page-title">
                    Calendario {modo === 'individual' ? `de ${selectedPet?.name}` : 'Global'}
                </h2>

                {pets.length > 0 && (
                    <div className="evento-segmented" role="group" aria-label="Modo del calendario">
                        <button
                            type="button"
                            className={`evento-segmented-btn ${modo === 'individual' ? 'is-active' : ''}`}
                            aria-pressed={modo === 'individual'}
                            onClick={() => setModo('individual')}
                        >
                            Mascota activa
                        </button>
                        <button
                            type="button"
                            className={`evento-segmented-btn ${modo === 'global' ? 'is-active' : ''}`}
                            aria-pressed={modo === 'global'}
                            onClick={() => setModo('global')}
                        >
                            Todas
                        </button>
                    </div>
                )}
            </div>

            <EventoProvider petId={modo === 'individual' ? selectedPet?._id ?? null : null} isGlobal={modo === 'global'}>
                <EventoContainer isGlobal={modo === 'global'} />
            </EventoProvider>
        </div>
    );
}

export default EventoPage;