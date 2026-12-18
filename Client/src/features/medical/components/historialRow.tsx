import { useState } from "react";
import {
    Pencil, Trash2, ClipboardClock, Eye, Syringe, Stethoscope, Scissors, Bug, Ellipsis,
    Pill, Pipette, CalendarDays, User, MapPin, DollarSign, FileText, X,
    MapPinHouse
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ClipLoader } from "react-spinners";
import { AnimatePresence, motion } from "framer-motion";
import type { HistorialRowProps, IHistorial } from "../types/historial.type";
import { formatDate } from "../../../components/utils/dateUtils";
import '../style/historial.css'

interface Props extends HistorialRowProps {
    selectedIds: string[];
    onToggleSelect: (id: string) => void;
}


const TIPOS: Record<string, { label: string; icon: LucideIcon }> = {
    consulta:        { label: "Consulta",        icon: Stethoscope },
    vacuna:          { label: "Vacuna",          icon: Syringe },
    cirugia:         { label: "Cirugía",         icon: Scissors },
    pastilla:        { label: "Pastilla",        icon: Pill },
    pipeta:          { label: "Pipeta",          icon: Pipette },
    desparasitacion: { label: "Desparasitación", icon: Bug },
    control:         { label: "Control",         icon: ClipboardClock },
    otro:            { label: "Otro",            icon: Ellipsis },
};

const getTipoInfo = (tipo: string) =>
    TIPOS[tipo] ? { key: tipo, ...TIPOS[tipo] } : { key: "otro", ...TIPOS.otro };

export const HistorialRow = ({
    historial, loading, onEdit, onDelete, selectedIds, onToggleSelect,
}: Props) => {
    const [confirmId, setConfirmId] = useState<string | null>(null);
    const [viewing, setViewing] = useState<IHistorial | null>(null);

    if (loading) {
        return <div className="hist-loading"><ClipLoader color="#1D9E75" size={36} /><p>Cargando...</p></div>;
    }

    if (!historial.length) {
        return (
            <div className="hist-empty">
                <ClipboardClock size={48} />
                <h3>Sin resultados</h3>
                <p>No hay registros que coincidan con este filtro.</p>
            </div>
        );
    }

    const viewingInfo = viewing ? getTipoInfo(viewing.tipo) : null;

    return (
        <>
            <div className="hist-grid">
                {historial.map((h) => {
                    const tipo = getTipoInfo(h.tipo);
                    const Icon = tipo.icon;
                    const isSelected = selectedIds.includes(h._id);
                    const confirming = confirmId === h._id;

                    return (
                        <article
                            key={h._id}
                            className={`hist-card hist-tone-${tipo.key} ${isSelected ? "hist-card--selected" : ""}`}
                        >
                            {/* Encabezado */}
                            <div className="hist-card__head">
                                <input
                                    type="checkbox"
                                    className="hist-check"
                                    checked={isSelected}
                                    onChange={() => onToggleSelect(h._id)}
                                    aria-label={`Seleccionar ${h.titulo}`}
                                />
                                <span className="hist-card__icon">
                                    <Icon size={16} />
                                </span>
                                <h3 className="hist-card__title" title={h.titulo}>{h.titulo}</h3>
                                <span className="hist-card__tag">{tipo.label}</span>
                            </div>

                            {/* Datos */}
                            <div className="hist-card__meta">
                                <span className="hist-chip">
                                    <CalendarDays size={13} />
                                    {formatDate(h.fecha?.toString() || "")}
                                </span>

                                {h.veterinario && (
                                    <span className="hist-chip">
                                        <User size={13} />
                                        {h.veterinario}
                                    </span>
                                )}

                                
                                {h.clinica && (
                                    <span className="hist-chip">
                                        <MapPinHouse size={13} />
                                        {h.clinica}
                                    </span>
                                )}


                                {h.costo ? (
                                    <span className="hist-chip hist-chip--price">
                                        ${h.costo.toLocaleString("es-AR")}
                                    </span>
                                ) : null}
                            </div>

                            {h.descripcion && <p className="hist-card__desc">{h.descripcion}</p>}

                            {/* Acciones */}
                            <div className={`hist-actions ${confirming ? "is-confirming" : ""}`}>
                                {confirming ? (
                                    <div className="hist-confirm">
                                        <span>¿Eliminar?</span>
                                        <button
                                            type="button"
                                            className="hist-confirm-yes"
                                            onClick={() => { onDelete(h._id); setConfirmId(null); }}
                                        >
                                            Sí
                                        </button>
                                        <button
                                            type="button"
                                            className="hist-confirm-no"
                                            onClick={() => setConfirmId(null)}
                                        >
                                            No
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <button
                                            type="button"
                                            className="hist-btn hist-btn--view"
                                            onClick={() => setViewing(h)}
                                            title="Ver detalle"
                                            aria-label="Ver detalle"
                                        >
                                            <Eye size={16} />
                                        </button>
                                        <button
                                            type="button"
                                            className="hist-btn hist-btn--edit"
                                            onClick={() => onEdit(h)}
                                            title="Editar"
                                            aria-label="Editar"
                                        >
                                            <Pencil size={16} />
                                        </button>
                                        <button
                                            type="button"
                                            className="hist-btn hist-btn--delete"
                                            onClick={() => setConfirmId(h._id)}
                                            title="Eliminar"
                                            aria-label="Eliminar"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>

            {/* Modal de detalle */}
            <AnimatePresence>
                {viewing && viewingInfo && (
                    <motion.div
                        className="enfermedad-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setViewing(null)}
                    >
                        <motion.div
                            className={`enfermedad-modal-content hist-tone-${viewingInfo.key}`}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="enfermedad-modal-header">
                                <div className="enfermedad-modal-icon hist-modal-icon">
                                    <viewingInfo.icon size={22} />
                                </div>
                                <div>
                                    <h3>{viewing.titulo}</h3>
                                    <h5>{viewingInfo.label} • {formatDate(viewing.fecha?.toString() || "")}</h5>
                                </div>
                                <button
                                    type="button"
                                    className="enfermedad-modal-close"
                                    onClick={() => setViewing(null)}
                                    aria-label="Cerrar"
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            <div className="enfermedad-modal-body">
                                <dl className="hist-detail">
                                    {viewing.veterinario && (
                                        <div className="hist-detail__row">
                                            <dt><User size={14} /> Veterinario</dt>
                                            <dd>{viewing.veterinario}</dd>
                                        </div>
                                    )}
                                    {viewing.clinica && (
                                        <div className="hist-detail__row">
                                            <dt><MapPin size={14} /> Clínica</dt>
                                            <dd>{viewing.clinica}</dd>
                                        </div>
                                    )}
                                    {viewing.costo ? (
                                        <div className="hist-detail__row">
                                            <dt><DollarSign size={14} /> Costo</dt>
                                            <dd>${viewing.costo.toLocaleString("es-AR")}</dd>
                                        </div>
                                    ) : null}
                                </dl>

                                {viewing.descripcion && (
                                    <div className="hist-detail__desc">
                                        <span className="hist-detail__label"><FileText size={14} /> Descripción</span>
                                        <p>{viewing.descripcion}</p>
                                    </div>
                                )}
                            </div>

                            <div className="hist-modal-footer">
                                <button
                                    type="button"
                                    className="enfermedad-btn enfermedad-btn-secondary"
                                    onClick={() => setViewing(null)}
                                >
                                    Cerrar
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};