import { useState } from "react";
import {
    Pencil, Trash2, ClipboardClock, Stethoscope, Syringe, Scissors,
    Bug, ClipboardCheck, CalendarDays, Building2, Wallet, FileText
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ClipLoader } from "react-spinners";
import type { HistorialRowProps } from "../types/historial.type";

const TIPOS: Record<string, { label: string; icon: LucideIcon }> = {
    consulta:        { label: 'Consulta',        icon: Stethoscope },
    vacuna:          { label: 'Vacuna',          icon: Syringe },
    cirugia:         { label: 'Cirugía',         icon: Scissors },
    desparasitacion: { label: 'Desparasitación', icon: Bug },
    control:         { label: 'Control',         icon: ClipboardCheck },
    otro:            { label: 'Otro',            icon: ClipboardClock },
};

const getTipo = (tipo: string) =>
    TIPOS[tipo] ? { key: tipo, ...TIPOS[tipo] } : { key: 'otro', ...TIPOS.otro };

export const HistorialRow = ({ historial, loading, onEdit, onDelete }: HistorialRowProps) => {
    const [confirmId, setConfirmId] = useState<string | null>(null);

    if (loading) {
        return <div className="enfermedad-loading"><ClipLoader color="#1D9E75" size={40} /><p>Cargando...</p></div>;
    }

    if (!historial.length) {
        return (
            <div className="enfermedad-empty">
                <ClipboardClock size={64} />
                <h3>Sin registros médicos</h3>
                <p>Agregá el primer registro de historial médico</p>
            </div>
        );
    }

    return (
        <div className="enfermedad-list">
            {historial.map((h) => {
                const tipo = getTipo(h.tipo);
                const Icon = tipo.icon;

                return (
                    <div key={h._id} className={`enfermedad-card enfermedad-card--${tipo.key}`}>

                        {/* Header */}
                        <div className="enfermedad-card-header">
                            <div className="enfermedad-card-title">
                                <div className="enfermedad-card-icon">
                                    <Icon size={20} />
                                </div>
                                <h3>{h.titulo}</h3>
                            </div>
                            <span className={`enfermedad-gravedad-badge tipo-${tipo.key}`}>
                                {tipo.label}
                            </span>
                        </div>

                        <div className="enfermedad-card-body">

                            {/* Datos principales en una sola franja */}
                            <div className="enfermedad-meta">
                                <div className="enfermedad-meta-item">
                                    <div className="enfermedad-meta-icon"><CalendarDays size={16} /></div>
                                    <div className="enfermedad-meta-text">
                                        <span className="enfermedad-meta-label">Fecha</span>
                                        <p>{new Date(h.fecha).toLocaleDateString('es-AR')}</p>
                                    </div>
                                </div>

                                {h.veterinario && (
                                    <div className="enfermedad-meta-item">
                                        <div className="enfermedad-meta-icon"><Stethoscope size={16} /></div>
                                        <div className="enfermedad-meta-text">
                                            <span className="enfermedad-meta-label">Veterinario</span>
                                            <p>{h.veterinario}</p>
                                        </div>
                                    </div>
                                )}

                                {h.clinica && (
                                    <div className="enfermedad-meta-item">
                                        <div className="enfermedad-meta-icon"><Building2 size={16} /></div>
                                        <div className="enfermedad-meta-text">
                                            <span className="enfermedad-meta-label">Clínica</span>
                                            <p>{h.clinica}</p>
                                        </div>
                                    </div>
                                )}

                                {h.costo ? (
                                    <div className="enfermedad-meta-item">
                                        <div className="enfermedad-meta-icon"><Wallet size={16} /></div>
                                        <div className="enfermedad-meta-text">
                                            <span className="enfermedad-meta-label">Costo</span>
                                            <p>${h.costo.toLocaleString('es-AR')}</p>
                                        </div>
                                    </div>
                                ) : null}
                            </div>

                            {/* Descripción */}
                            {h.descripcion && (
                                <div className="enfermedad-notes">
                                    <div className="enfermedad-note">
                                        <span className="enfermedad-note-label">
                                            <FileText size={14} /> Descripción
                                        </span>
                                        <p>{h.descripcion}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="enfermedad-card-footer">
                            <button className="enfermedad-btn-action enfermedad-btn-edit" onClick={() => onEdit(h)} type="button">
                                <Pencil size={16} /> Editar
                            </button>

                            {confirmId === h._id ? (
                                <div className="enfermedad-confirm">
                                    <span>¿Eliminar?</span>
                                    <button
                                        className="enfermedad-btn-action enfermedad-btn-danger"
                                        onClick={() => { onDelete(h._id); setConfirmId(null); }}
                                        type="button"
                                    >
                                        Sí
                                    </button>
                                    <button
                                        className="enfermedad-btn-action enfermedad-btn-cancel"
                                        onClick={() => setConfirmId(null)}
                                        type="button"
                                    >
                                        No
                                    </button>
                                </div>
                            ) : (
                                <button className="enfermedad-btn-action enfermedad-btn-delete" onClick={() => setConfirmId(h._id)} type="button">
                                    <Trash2 size={16} /> Eliminar
                                </button>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};