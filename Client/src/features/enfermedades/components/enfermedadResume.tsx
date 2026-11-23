import { Activity, AlertCircle, CheckCircle, Repeat } from "lucide-react";
import type { EnfermedadResumen } from "../types/enfermedades.type";
import "../style/enfermedad.css";

export const EnfermedadResumenCards = ({ resumen }: { resumen: EnfermedadResumen }) => {
    const items = [
        { key: 'activa', label: 'Activas', value: resumen.activa, icon: AlertCircle, color: 'red' },
        { key: 'en_tratamiento', label: 'En tratamiento', value: resumen.en_tratamiento, icon: Activity, color: 'blue' },
        { key: 'cronica', label: 'Crónicas', value: resumen.cronica, icon: Repeat, color: 'orange' },
        { key: 'recuperada', label: 'Recuperadas', value: resumen.recuperada, icon: CheckCircle, color: 'green' },
    ] as const;

    return (
        <div className="enfermedad-resumen-grid">
            {items.map((item) => {
                const Icon = item.icon;
                return (
                    <div key={item.key} className={`enfermedad-resumen-card enfermedad-resumen-${item.color}`}>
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