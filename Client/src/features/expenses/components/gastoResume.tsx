import {
    Dog, Stethoscope, Pill, ToyBrick, Sparkles, Scissors, Ellipsis, CircleDollarSign
} from "lucide-react";
import type { GastoResumen } from "../types/gasto.type";
import "../style/gasto.css";

interface Props {
    resumen: GastoResumen;
    activeFilter: string;
    onFilterChange: (filter: string) => void;
}

export const GastoResumenCards = ({ resumen, activeFilter, onFilterChange }: Props) => {
    const items = [
        { key: "alimento", label: "Alimento", value: resumen.alimento, icon: Dog, color: "green" },
        { key: "veterinaria", label: "Veterinaria", value: resumen.veterinaria, icon: Stethoscope, color: "blue" },
        { key: "medicamentos", label: "Medicamentos", value: resumen.medicamentos, icon: Pill, color: "red" },
        { key: "juguetes", label: "Juguetes", value: resumen.juguetes, icon: ToyBrick, color: "orange" },
        { key: "higiene", label: "Higiene", value: resumen.higiene, icon: Sparkles, color: "green" },
        { key: "peluqueria", label: "Peluquería", value: resumen.peluqueria, icon: Scissors, color: "orange" },
        { key: "otros", label: "Otros", value: resumen.otros, icon: Ellipsis, color: "gray" },
        { key: "total", label: "Total", value: resumen.total, icon: CircleDollarSign, color: "blue" },
    ] as const;

    return (
        <div className="enfermedad-resumen-grid">
            {items.map((item) => {
                const Icon = item.icon;
                const isActive = activeFilter === item.key;

                return (
                    <div
                        key={item.key}
                        className={`enfermedad-resumen-card enfermedad-resumen-${item.color} ${
                            isActive ? "active-filter" : ""
                        }`}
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
                            <p className="enfermedad-resumen-value">
                                ${item.value.toLocaleString("es-AR")}
                            </p>
                            <p className="enfermedad-resumen-label">{item.label}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};