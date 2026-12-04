import { Wallet, Calendar, HeartPulse, FileText } from "lucide-react";
import type { DashboardGlobal } from "../types/dashboard.type";
import "../style/dashboard.css";

export const DashboardStats = ({ global }: { global?: DashboardGlobal }) => {
    
    const totalGastos = global?.totalGastosPeriodo || 0;
    const eventos = global?.eventosProximosCount || 0;
    const salud = global?.enfermedadesActivasCount || 0;
    const archivos = global?.archivosCount || 0;

    const cards = [
        { title: "Gastos del período", value: `$${totalGastos.toLocaleString('es-AR')}`, icon: Wallet, color: "green" },
        { title: "Eventos (7 días)", value: eventos, icon: Calendar, color: "blue" },
        { title: "Salud", value: salud, icon: HeartPulse, color: "red" },
        { title: "Archivos", value: archivos, icon: FileText, color: "orange" },
    ];

    return (
        <div className="dash-stats-grid">
            {cards.map((c, i) => (
                <div key={i} className={`dash-stat-card dash-stat-${c.color}`}>
                    <div className="dash-stat-icon"><c.icon size={24} /></div>
                    <div>
                        <p className="dash-stat-value">{c.value}</p>
                        <p className="dash-stat-title">{c.title}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};