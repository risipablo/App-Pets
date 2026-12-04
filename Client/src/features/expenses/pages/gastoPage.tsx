import { useState } from "react";
import { GastoProvider } from "../context/GastoContext";
import { GastoContainer } from "../components/gastoContainer";
import { usePetContext } from "../../enfermedades/context/petContext";

function GastoPage() {
    const { selectedPet, pets, loading } = usePetContext();
    const [viewMode, setViewMode] = useState<'individual' | 'global'>('individual');

    if (loading) return <p>Cargando...</p>;

    if (!selectedPet && viewMode === 'individual') {
        return (
            <div className="container-pages">
                <h2>Gastos</h2>
                <p>Seleccioná una mascota en el menú para ver sus gastos.</p>
            </div>
        );
    }

    return (
        <div className="container-pages">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
                <h2>Gastos {viewMode === 'individual' ? `de ${selectedPet?.name}` : 'Globales'}</h2>
                
                {pets.length > 0 && (
                    <div className="gasto-tabs" style={{ display: 'flex', background: '#f3f4f6', padding: '4px', borderRadius: '8px' }}>
                        <button
                            onClick={() => setViewMode('individual')}
                            style={{
                                padding: '8px 16px', border: 'none', borderRadius: '6px', cursor: 'pointer',
                                background: viewMode === 'individual' ? '#fff' : 'transparent',
                                boxShadow: viewMode === 'individual' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                                fontWeight: viewMode === 'individual' ? 600 : 400
                            }}
                        >
                            Mascota Activa
                        </button>
                        <button
                            onClick={() => setViewMode('global')}
                            style={{
                                padding: '8px 16px', border: 'none', borderRadius: '6px', cursor: 'pointer',
                                background: viewMode === 'global' ? '#fff' : 'transparent',
                                boxShadow: viewMode === 'global' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                                fontWeight: viewMode === 'global' ? 600 : 400
                            }}
                        >
                            Todas mis mascotas
                        </button>
                    </div>
                )}
            </div>

            <GastoProvider petId={viewMode === 'individual' ? selectedPet?._id ?? null : null} isGlobal={viewMode === 'global'}>
                <GastoContainer isGlobal={viewMode === 'global'} />
            </GastoProvider>
        </div>
    );
}

export default GastoPage;