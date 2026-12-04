import { useState } from "react";
import { useDashboard } from "../hook/useDashboard";
import { usePetContext } from "../../enfermedades/context/petContext";
import { DashboardStats } from "../components/dashboardStats";
import { DashboardPetCard } from "../components/dashboardPetCard";
import { DashboardTimeline } from "../components/dashboardTimeline";
import { DashboardUpcomingEvents } from "../components/dashboardUpcomingEvents";
import { ClipLoader } from "react-spinners";
import "../../../index.css";
import "../style/dashboard.css";

function DashboardPage() {
    const { pets } = usePetContext();
    
    const [filtroTiempo, setFiltroTiempo] = useState('mes_actual');
    const [filtroPetId, setFiltroPetId] = useState<string>('');

    const { data, loading } = useDashboard(filtroTiempo, filtroPetId || null);

    if (loading || !data) {
        return <div className="container-pages" style={{ display: 'flex', justifyContent: 'center', padding: 50 }}><ClipLoader color="#1D9E75" /></div>;
    }

    return (
        <div className="container-pages dash-page">
            <div className="dash-header">
                <div>
                    <h2 style={{ margin: 0 }}>Inicio</h2>
                    <p style={{ margin: '4px 0 0', color: '#6b7280', fontSize: '14px' }}>Resumen general de tus mascotas.</p>
                </div>
                
                <div className="dash-filters">
                    <select 
                        className="dash-select" 
                        value={filtroPetId} 
                        onChange={(e) => setFiltroPetId(e.target.value)}
                    >
                        <option value="">Todas las mascotas</option>
                        {pets.map(p => (
                            <option key={p._id} value={p._id}>{p.name}</option>
                        ))}
                    </select>

                    <select 
                        className="dash-select" 
                        value={filtroTiempo} 
                        onChange={(e) => setFiltroTiempo(e.target.value)}
                    >
                        <option value="mes_actual">Este mes</option>
                        <option value="general">Histórico total</option>
                        <option value="mes_2026_11">Noviembre 2026</option>
                        <option value="mes_2026_12">Diciembre 2026</option>
                    </select>
                </div>
            </div>

            <DashboardStats global={data.global} />

            <div className="dash-main-grid">
                <div className="dash-left-col">
                    <h3 className="dash-section-title">Mis Mascotas</h3>
                    <div className="dash-pets-grid">
                        {data.porMascota?.map(m => (
                            <DashboardPetCard key={m.pet._id} data={m} />
                        ))}
                    </div>
                </div>

                <div className="dash-sidebar">
                    
                    <DashboardUpcomingEvents eventos={data.proximosEventos || []} />
                    <DashboardTimeline items={data.timeline || []} />
                </div>
            </div>
        </div>
    );
}

export default DashboardPage;