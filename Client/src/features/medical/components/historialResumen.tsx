import { Syringe, Stethoscope, Scissors, Bug, ClipboardList, Ellipsis } from "lucide-react";
import type { HistorialResumen } from "../types/historial.type";


export const HistorialResumenCards = ({ resumen }: { resumen: HistorialResumen }) => {
    const items = [
        { key: 'consulta', label: 'Consultas', value: resumen.consulta, icon: Stethoscope, color: 'blue' },
        { key: 'vacuna', label: 'Vacunas', value: resumen.vacuna, icon: Syringe, color: 'green' },
        { key: 'cirugia', label: 'Cirugías', value: resumen.cirugia, icon: Scissors, color: 'red' },
        { key: 'desparasitacion', label: 'Desparasitación', value: resumen.desparasitacion, icon: Bug, color: 'orange' },
        { key: 'control', label: 'Controles', value: resumen.control, icon: ClipboardList, color: 'blue' },
        { key: 'otro', label: 'Otros', value: resumen.otro, icon: Ellipsis, color: 'green' },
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