import { useState } from "react";
import { Dog, Cat, ChevronDown, ChevronUp, HeartPulse, Calendar, Wallet, ClipboardClock } from "lucide-react";
import { Link } from "react-router-dom";
import type { DashboardMascota } from "../types/dashboard.type";
import "../style/dashboard.css";

export const DashboardPetCard = ({ data }: { data: DashboardMascota }) => {
    const [expanded, setExpanded] = useState(false);
    const { pet, eventosProximos = [], enfermedadesActivas = [], historialReciente = [] } = (data || {}) as DashboardMascota & {
        historialReciente?: Array<{ _id: string; fecha: string | Date; titulo: string }>;
    };
    const gastoPeriodo = (data as DashboardMascota & { gastoPeriodo?: number }).gastoPeriodo ?? 0;

    if (!pet) return null;

    return (
        <div className="dash-pet-card">
            <div className="dash-pet-header">
                <div className="dash-pet-avatar">
                    {pet.avatarUrl ? <img src={pet.avatarUrl} alt={pet.name} /> : (pet.type === 'dog' ? <Dog size={28} /> : <Cat size={28} />)}
                </div>
                <div className="dash-pet-info">
                    <h3>{pet.name}</h3>
                    <span>{pet.age} años</span>
                </div>
            </div>

            <div className="dash-pet-summary">
                <div className="dash-pet-mini-stat">
                    <Wallet size={16} />
                    <span>${(gastoPeriodo || 0).toLocaleString('es-AR')} en el período</span>
                </div>
                <div className="dash-pet-mini-stat">
                    <Calendar size={16} />
                    <span>{eventosProximos.length} eventos próximos</span>
                </div>
                <div className="dash-pet-mini-stat">
                    <HeartPulse size={16} />
                    <span>{enfermedadesActivas.length} alertas activas</span>
                </div>
            </div>

            <button className="dash-pet-expand" onClick={() => setExpanded(!expanded)}>
                {expanded ? <><ChevronUp size={16} /> Ocultar detalles</> : <><ChevronDown size={16} /> Ver más</>}
            </button>

            {expanded && (
                <div className="dash-pet-details">
                    {enfermedadesActivas.length > 0 && (
                        <div className="dash-detail-section">
                            <h4>Enfermedades Activas</h4>
                            <ul>
                                {enfermedadesActivas.map(en => (
                                    <li key={en._id} className="text-red">{en.nombre} ({en.estado})</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {eventosProximos.length > 0 && (
                        <div className="dash-detail-section">
                            <h4>Próximos Eventos</h4>
                            <ul>
                                {eventosProximos.slice(0, 3).map(e => (
                                    <li key={e._id}>{new Date(e.fechaInicio).toLocaleDateString()} - {e.titulo}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {historialReciente.length > 0 && (
                        <div className="dash-detail-section">
                            <h4>Último Historial</h4>
                            <ul>
                                {historialReciente.map(h => (
                                    <li key={h._id} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <ClipboardClock size={12} /> 
                                        {new Date(h.fecha).toLocaleDateString()} - {h.titulo}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="dash-pet-actions">
                        <Link to="/pet">Ver perfil completo</Link>
                    </div>
                </div>
            )}
        </div>
    );
};