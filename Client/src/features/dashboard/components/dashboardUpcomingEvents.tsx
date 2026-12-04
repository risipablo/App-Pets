/* eslint-disable @typescript-eslint/no-explicit-any */
import { Clock } from "lucide-react";
import { Link } from "react-router-dom";
import "../style/dashboard.css";

export const DashboardUpcomingEvents = ({ eventos }: { eventos: any[] }) => {
    if (!eventos || eventos.length === 0) {
        return (
            <div className="dash-widget">
                <h3 className="dash-section-title">Próximos Eventos</h3>
                <p className="dash-empty">No hay eventos en los próximos 7 días.</p>
            </div>
        );
    }

    return (
        <div className="dash-widget">
            <div className="dash-widget-header">
                <h3 className="dash-section-title" style={{ margin: 0 }}>Próximos Eventos</h3>
                <Link to="/settings" className="dash-link">Ver calendario</Link>
            </div>
            <ul className="dash-event-list">
                {eventos.slice(0, 4).map((e) => (
                    <li key={e._id} className="dash-event-item">
                        <div className="dash-event-date">
                            <span className="dash-event-day">{new Date(e.fechaInicio).getDate()}</span>
                            <span className="dash-event-month">
                                {new Date(e.fechaInicio).toLocaleString('es-AR', { month: 'short' }).toUpperCase()}
                            </span>
                        </div>
                        <div className="dash-event-info">
                            <p className="dash-event-title">{e.titulo}</p>
                            <span className="dash-event-meta">
                                <Clock size={12} /> {new Date(e.fechaInicio).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })} hs
                            </span>
                            <span className="dash-event-pet">🐾 {e.petId?.name || 'Mascota'}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};