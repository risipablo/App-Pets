import { Wallet, Calendar } from "lucide-react";
import type { TimelineItem } from "../types/dashboard.type";
import "../style/dashboard.css";

export const DashboardTimeline = ({ items }: { items: TimelineItem[] }) => {
    if (!items.length) return <p className="dash-empty">No hay actividad reciente.</p>;

    return (
        <div className="dash-timeline">
            <h3 className="dash-section-title">Últimas Actividades</h3>
            <ul className="dash-timeline-list">
                {items.map((item, i) => (
                    <li key={i} className="dash-timeline-item">
                        <div className={`dash-timeline-icon dash-icon-${item.tipo}`}>
                            {item.tipo === 'evento' ? <Calendar size={16} /> : <Wallet size={16} />}
                        </div>
                        <div className="dash-timeline-content">
                            <p>{item.titulo}</p>
                            <span>{item.petName} • {new Date(item.fecha).toLocaleDateString()}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};