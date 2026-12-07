import { Activity, AlertCircle, CheckCircle, Repeat } from "lucide-react";
import "../style/enfermedad.css";
import type { EnfermedadResumen } from "../types/enfermedades.type";

interface Props {
    resumen: EnfermedadResumen;
    activeFilter: string;
    onFilterChange: (filter: string) => void;
}

export const EnfermedadResumenCards = ({ resumen, activeFilter, onFilterChange }: Props) => {
    const items = [
        { key: 'activa', label: 'Activas', value: resumen.activa, icon: AlertCircle, color: 'red' },
        { key: 'en_tratamiento', label: 'En tratamiento', value: resumen.en_tratamiento, icon: Activity, color: 'blue' },
        { key: 'cronica', label: 'Crónicas', value: resumen.cronica, icon: Repeat, color: 'orange' },
        { key: 'recuperada', label: 'Recuperadas', value: resumen.recuperada, icon: CheckCircle, color: 'green' },
        { key: 'total', label: 'Todas', value: resumen.total, icon: Activity, color: 'gray' }, // Agregamos "Todas" para poder quitar el filtro
    ] as const;

    return (
        <div className="enfermedad-resumen-grid">
            {items.map((item) => {
                const Icon = item.icon;
                const isActive = activeFilter === item.key;

                return (
                    <div 
                        key={item.key} 
                        className={`enfermedad-resumen-card enfermedad-resumen-${item.color}`}
                        onClick={() => onFilterChange(item.key)}
                        style={{ 
                            cursor: 'pointer', 
                            transition: 'all 0.2s',
                            border: isActive ? `2px solid #1D9E75` : '1px solid transparent',
                            transform: isActive ? 'scale(1.02)' : 'none'
                        }}
                    >
                        <div className="enfermedad-resumen-icon"><Icon size={22} /></div>
                        <div>
                            <p className="enfermedad-resumen-value">{item.value}</p>
                            <p className="enfermedad-resumen-label">{item.label}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};