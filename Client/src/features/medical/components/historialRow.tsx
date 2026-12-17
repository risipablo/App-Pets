import { useState } from "react";
import { Pencil, Trash2, ClipboardClock, Eye, Syringe, Stethoscope, Scissors, Bug, Ellipsis, CalendarDays, User, MapPin, DollarSign, FileText, X } from "lucide-react";
import { ClipLoader } from "react-spinners";
import { AnimatePresence, motion } from "framer-motion";
import type { HistorialRowProps, IHistorial } from "../types/historial.type";
import { formatDate } from "../../../components/utils/dateUtils";

interface Props extends HistorialRowProps {
    selectedIds: string[];
    onToggleSelect: (id: string) => void;
}

const getTipoInfo = (tipo: string) => {
    switch (tipo) {
        case "consulta": return { label: "Consulta", icon: Stethoscope, class: "consulta" };
        case "vacuna": return { label: "Vacuna", icon: Syringe, class: "vacuna" };
        case "cirugia": return { label: "Cirugía", icon: Scissors, class: "cirugia" };
        case "pastilla": return { label: "Pastilla", icon: Scissors, class: "pastilla" };
        case "pipeta": return { label: "Pipeta", icon: Scissors, class: "pipeta" };
        case "desparasitacion": return { label: "Desparasitación", icon: Bug, class: "desparasitacion" };
        case "control": return { label: "Control", icon: ClipboardClock, class: "control" };
        default: return { label: "Otro", icon: Ellipsis, class: "otro" };
    }
};

export const HistorialRow = ({
    historial, loading, onEdit, onDelete, selectedIds, onToggleSelect,
}: Props) => {
    const [confirmId, setConfirmId] = useState<string | null>(null);
    const [viewing, setViewing] = useState<IHistorial | null>(null);

    if (loading) {
        return <div className="enfermedad-loading"><ClipLoader color="#1D9E75" size={40} /><p>Cargando...</p></div>;
    }

    if (!historial.length) {
        return (
            <div className="enfermedad-empty">
                <ClipboardClock size={64} />
                <h3>Sin resultados</h3>
                <p>No hay registros que coincidan con este filtro.</p>
            </div>
        );
    }

    return (
        <>
            <div className="enfermedad-grid">
                {historial.map((h) => {
                    const tipoInfo = getTipoInfo(h.tipo);
                    const Icon = tipoInfo.icon;
                    const isSelected = selectedIds.includes(h._id);

                    return (
                        <div
                            key={h._id}
                            className={`enfermedad-card enfermedad-card--${tipoInfo.class} ${isSelected ? "enfermedad-card--selected" : ""}`}
                        >
                            <div className="enfermedad-card-header">
                                <div className="enfermedad-card-title">
                                    <input
                                        type="checkbox"
                                        className="historial-select-checkbox"
                                        checked={isSelected}
                                        onChange={() => onToggleSelect(h._id)}
                                        aria-label={`Seleccionar ${h.titulo}`}
                                    />
                                    <div className="enfermedad-card-icon">
                                        <Icon size={20} />
                                    </div>
                                    <h3>{h.titulo}</h3>
                                </div>
                                <span className={`enfermedad-gravedad-badge tipo-${tipoInfo.class}`}>
                                    {tipoInfo.label}
                                </span>
                            </div>

                            <div className="enfermedad-card-body">
                                <div className="enfermedad-meta">
                                    <div className="enfermedad-meta-item">
                                        <div className="enfermedad-meta-icon"><CalendarDays size={16} /></div>
                                        <div className="enfermedad-meta-text">
                                            <span className="enfermedad-meta-label">Fecha</span>
                                            <p>{formatDate(h.fecha?.toString() || "")}</p>
                                        </div>
                                    </div>

                                    {h.veterinario && (
                                        <div className="enfermedad-meta-item">
                                            <div className="enfermedad-meta-icon"><User size={16} /></div>
                                            <div className="enfermedad-meta-text">
                                                <span className="enfermedad-meta-label">Veterinario</span>
                                                <p>{h.veterinario}</p>
                                            </div>
                                        </div>
                                    )}

                                    {h.costo && h.costo > 0 ? (
                                        <div className="enfermedad-meta-item">
                                            <div className="enfermedad-meta-icon"><DollarSign size={16} /></div>
                                            <div className="enfermedad-meta-text">
                                                <span className="enfermedad-meta-label">Costo</span>
                                                <p>${h.costo.toLocaleString("es-AR")}</p>
                                            </div>
                                        </div>
                                    ) : null}
                                </div>

                                {h.descripcion && (
                                    <div className="enfermedad-notes">
                                        <div className="enfermedad-note">
                                            <div className="enfermedad-note-label"><FileText size={14} /> Descripción</div>
                                            <p>{h.descripcion}</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="enfermedad-card-footer">
                                <button
                                    className="enfermedad-btn-action enfermedad-btn-view"
                                    onClick={() => setViewing(h)}
                                    type="button"
                                    title="Ver detalles"
                                >
                                    <Eye size={16} /> Ver
                                </button>

                                <button
                                    className="enfermedad-btn-action enfermedad-btn-edit"
                                    onClick={() => onEdit(h)}
                                    type="button"
                                >
                                    <Pencil size={16} /> Editar
                                </button>

                                {confirmId === h._id ? (
                                    <div className="enfermedad-confirm">
                                        <span>¿Eliminar?</span>
                                        <button
                                            className="enfermedad-btn-action enfermedad-btn-danger"
                                            onClick={() => { onDelete(h._id); setConfirmId(null); }}
                                        >
                                            Sí
                                        </button>
                                        <button
                                            className="enfermedad-btn-action enfermedad-btn-cancel"
                                            onClick={() => setConfirmId(null)}
                                        >
                                            No
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        className="enfermedad-btn-action enfermedad-btn-delete"
                                        onClick={() => setConfirmId(h._id)}
                                        type="button"
                                    >
                                        <Trash2 size={16} /> Eliminar
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <AnimatePresence>
                {viewing && (
                    <motion.div
                        className="enfermedad-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setViewing(null)}
                    >
                        <motion.div
                            className="enfermedad-modal-content"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="enfermedad-modal-header">
                                <div className={`enfermedad-modal-icon enfermedad-card--${getTipoInfo(viewing.tipo).class}`}>
                                    {(() => {
                                        const ViewIcon = getTipoInfo(viewing.tipo).icon;
                                        return <ViewIcon size={22} />;
                                    })()}
                                </div>
                                <div>
                                    <h3>{viewing.titulo}</h3>
                                    <h5>
                                        {getTipoInfo(viewing.tipo).label} • {formatDate(viewing.fecha?.toString() || "")}
                                    </h5>
                                </div>
                                <button
                                    type="button"
                                    className="enfermedad-modal-close"
                                    onClick={() => setViewing(null)}
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            <div className="enfermedad-modal-body">
                                <div className="enfermedad-meta" style={{ marginBottom: 16 }}>
                                    {viewing.veterinario && (
                                        <div className="enfermedad-meta-item">
                                            <div className="enfermedad-meta-icon"><User size={16} /></div>
                                            <div className="enfermedad-meta-text">
                                                <span className="enfermedad-meta-label">Veterinario</span>
                                                <p>{viewing.veterinario}</p>
                                            </div>
                                        </div>
                                    )}
                                    {viewing.clinica && (
                                        <div className="enfermedad-meta-item">
                                            <div className="enfermedad-meta-icon"><MapPin size={16} /></div>
                                            <div className="enfermedad-meta-text">
                                                <span className="enfermedad-meta-label">Clínica</span>
                                                <p>{viewing.clinica}</p>
                                            </div>
                                        </div>
                                    )}
                                    {viewing.costo ? (
                                        <div className="enfermedad-meta-item">
                                            <div className="enfermedad-meta-icon"><DollarSign size={16} /></div>
                                            <div className="enfermedad-meta-text">
                                                <span className="enfermedad-meta-label">Costo</span>
                                                <p>${viewing.costo.toLocaleString("es-AR")}</p>
                                            </div>
                                        </div>
                                    ) : null}
                                </div>

                                {viewing.descripcion && (
                                    <div className="enfermedad-note">
                                        <div className="enfermedad-note-label"><FileText size={14} /> Descripción</div>
                                        <p>{viewing.descripcion}</p>
                                    </div>
                                )}
                            </div>

                            <div className="enfermedad-modal-actions" style={{ padding: "0 20px 20px" }}>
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