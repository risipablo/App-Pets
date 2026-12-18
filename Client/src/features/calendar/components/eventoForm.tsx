/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X, Calendar, Trash2 } from "lucide-react";
import type { IEvento, EventoFormData } from "../types/evento.type";
import { CATEGORIAS, CATEGORIA_LABEL, COLORES, CONTRASTE } from "./evento.constants";

import "../style/calendario.css";

interface Props {
    isOpen: boolean;
    editingEvento?: IEvento | null;
    fechaSeleccionada?: string | null;
    showTrigger?: boolean;
    onOpen: () => void;
    onClose: () => void;
    onSave: (d: EventoFormData) => Promise<boolean>;
    onDelete?: (id: string) => Promise<void>;
}

const EMPTY: EventoFormData = {
    titulo: "",
    descripcion: "",
    fechaInicio: "",
    fechaFin: "",
    todoElDia: false,
    categoria: "",
    completado: false,
};

const CATEGORIAS_CON_FIN = ["vacuna", "tratamiento", "medicamento"];

export const EventoForm = ({
    isOpen,
    editingEvento,
    fechaSeleccionada,
    showTrigger = true,
    onOpen,
    onClose,
    onSave,
    onDelete,
}: Props) => {
    const [formData, setFormData] = useState<EventoFormData>(EMPTY);
    const [submitting, setSubmitting] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);

    useEffect(() => {
        if (editingEvento) {
            setFormData({
                titulo: editingEvento.titulo,
                descripcion: editingEvento.descripcion || "",
                fechaInicio: editingEvento.fechaInicio.slice(0, 16),
                fechaFin: editingEvento.fechaFin ? editingEvento.fechaFin.slice(0, 16) : "",
                todoElDia: editingEvento.todoElDia,
                categoria: editingEvento.categoria,
                completado: editingEvento.completado || false,
            });
            setConfirmDelete(false);
        }
    }, [editingEvento]);

    useEffect(() => {
        if (fechaSeleccionada && isOpen && !editingEvento) {
            setFormData((prev) => ({
                ...prev,
                fechaInicio: `${fechaSeleccionada}T09:00`,
            }));
        }
    }, [fechaSeleccionada, isOpen, editingEvento]);

    useEffect(() => {
        if (!isOpen) {
            setFormData(EMPTY);
            setConfirmDelete(false);
        }
    }, [isOpen]);

    const handleChange = (f: keyof EventoFormData, v: string | boolean) => {
        if (f === "categoria" && !CATEGORIAS_CON_FIN.includes(v as string)) {
            setFormData((p) => ({ ...p, categoria: v as EventoFormData["categoria"], fechaFin: "" }));
            return;
        }
        setFormData((p) => ({ ...p, [f]: v }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        const ok = await onSave(formData);
        setSubmitting(false);
        if (ok) onClose();
    };

    const valid = formData.titulo.trim() && formData.fechaInicio && formData.categoria;
    const requiereFechaFin = CATEGORIAS_CON_FIN.includes(formData.categoria);

    return (
        <>
            {showTrigger && (
                <button className="btn-add-enfermedad" onClick={onOpen} type="button">
                    <Plus size={18} />
                    <span>{editingEvento ? "Editar evento" : "Nuevo evento"}</span>
                </button>
            )}

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="enfermedad-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    >
                        <motion.div
                            className="enfermedad-modal-content"
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.85, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="evento-modal-bar" style={{ background: formData.categoria ? COLORES[formData.categoria] : '#1D9E75' }} />

                            <div className="enfermedad-modal-header">
                                <div className="enfermedad-modal-icon">
                                    <Calendar size={22} />
                                </div>
                                <div>
                                    <h3>{editingEvento ? "Editar evento" : "Nuevo evento"}</h3>
                                    <h5>Calendario</h5>
                                </div>
                                <button
                                    type="button"
                                    className="enfermedad-modal-close"
                                    onClick={onClose}
                                    aria-label="Cerrar"
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="enfermedad-modal-body">
                                <div className="enfermedad-form-group">
                                    <label>Título *</label>
                                    <input
                                        type="text"
                                        className="enfermedad-input"
                                        value={formData.titulo}
                                        onChange={(e) => handleChange("titulo", e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Categoría *</label>
                                    <div className="evento-chip-group">
                                        {CATEGORIAS.map((cat) => {
                                            const active = formData.categoria === cat;
                                            return (
                                                <button
                                                    key={cat}
                                                    type="button"
                                                    onClick={() => handleChange("categoria", cat)}
                                                    style={{
                                                        padding: "6px 12px",
                                                        borderRadius: 999,
                                                        border: `1px solid ${active ? COLORES[cat] : "#e5e7eb"}`,
                                                        background: active ? COLORES[cat] : "#fff",
                                                        color: active ? CONTRASTE[cat] : "#374151",
                                                        fontSize: 13,
                                                        fontWeight: 600,
                                                        cursor: "pointer",
                                                    }}
                                                >
                                                    {CATEGORIA_LABEL[cat]}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Inicio *</label>
                                        <input
                                            type="datetime-local"
                                            className="enfermedad-input"
                                            value={formData.fechaInicio}
                                            onChange={(e) => handleChange("fechaInicio", e.target.value)}
                                            required
                                        />
                                    </div>

                                    {requiereFechaFin && (
                                        <div className="enfermedad-form-group">
                                            <label>Fin (Opcional)</label>
                                            <input
                                                type="datetime-local"
                                                className="enfermedad-input"
                                                value={formData.fechaFin}
                                                onChange={(e) => handleChange("fechaFin", e.target.value)}
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="enfermedad-form-row" style={{ alignItems: "center", gap: 16 }}>
                                    <label className="evento-check">
                                        <input
                                            type="checkbox"
                                            checked={formData.todoElDia}
                                            onChange={(e) => handleChange("todoElDia", e.target.checked)}
                                        />
                                        Todo el día
                                    </label>

                                    <label className="evento-check">
                                        <input
                                            type="checkbox"
                                            checked={formData.completado}
                                            onChange={(e) => handleChange("completado", e.target.checked)}
                                        />
                                        Finalizado
                                    </label>
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Descripción</label>
                                    <textarea
                                        className="enfermedad-input enfermedad-textarea"
                                        value={formData.descripcion}
                                        onChange={(e) => handleChange("descripcion", e.target.value)}
                                    />
                                </div>

                                <div className="evento-modal-actions">
                                    {editingEvento && onDelete && (
                                        confirmDelete ? (
                                            <div className="enfermedad-confirm">
                                                <span>¿Eliminar?</span>
                                                <button
                                                    type="button"
                                                    className="enfermedad-btn enfermedad-btn-danger"
                                                    onClick={async () => {
                                                        setSubmitting(true);
                                                        await onDelete(editingEvento._id);
                                                        setSubmitting(false);
                                                        setConfirmDelete(false);
                                                    }}
                                                >
                                                    Sí
                                                </button>
                                                <button
                                                    type="button"
                                                    className="enfermedad-btn enfermedad-btn-cancel"
                                                    onClick={() => setConfirmDelete(false)}
                                                >
                                                    No
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                className="evento-btn-delete"
                                                onClick={() => setConfirmDelete(true)}
                                                disabled={submitting}
                                            >
                                                <Trash2 size={16} /> Eliminar
                                            </button>
                                        )
                                    )}

                                    <div className="evento-modal-actions-main">
                                        <button
                                            type="button"
                                            className="enfermedad-btn enfermedad-btn-secondary"
                                            onClick={onClose}
                                            disabled={submitting}
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            type="submit"
                                            className="enfermedad-btn enfermedad-btn-primary"
                                            disabled={!valid || submitting}
                                        >
                                            <Plus size={18} />
                                            {submitting ? "Guardando..." : editingEvento ? "Guardar cambios" : "Guardar"}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};