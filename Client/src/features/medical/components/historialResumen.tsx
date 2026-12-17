import {
    Syringe, Stethoscope, Scissors, Bug, ClipboardList, Ellipsis, Pill, Droplets, Layers
} from "lucide-react";
import type { HistorialResumen } from "../types/historial.type";


interface Props {
    resumen: HistorialResumen;
    activeFilter: string;
    onFilterChange: (filter: string) => void;
}

export const HistorialResumenCards = ({ resumen, activeFilter, onFilterChange }: Props) => {
    const items = [
        { key: "consulta", label: "Consultas", value: resumen.consulta, icon: Stethoscope, color: "blue" },
        { key: "vacuna", label: "Vacunas", value: resumen.vacuna, icon: Syringe, color: "green" },
        { key: "cirugia", label: "Cirugías", value: resumen.cirugia, icon: Scissors, color: "red" },
        { key: "pastilla", label: "Pastillas", value: resumen.pastilla, icon: Pill, color: "orange" },
        { key: "pipeta", label: "Pipetas", value: resumen.pipeta, icon: Droplets, color: "blue" },
        { key: "desparasitacion", label: "Desparasitación", value: resumen.desparasitacion, icon: Bug, color: "orange" },
        { key: "control", label: "Controles", value: resumen.control, icon: ClipboardList, color: "green" },
        { key: "otro", label: "Otros", value: resumen.otro, icon: Ellipsis, color: "gray" },
        { key: "total", label: "Todas", value: resumen.total, icon: Layers, color: "green" },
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
                            cursor: "pointer",
                            transition: "all 0.2s",
                            border: isActive ? "2px solid #1D9E75" : "1px solid transparent",
                            transform: isActive ? "scale(1.02)" : "none",
                        }}
                    >
                        <div className="enfermedad-resumen-icon">
                            <Icon size={22} />
                        </div>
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