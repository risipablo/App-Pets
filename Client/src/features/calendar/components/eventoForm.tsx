import { useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X, Calendar, Trash2, Save } from "lucide-react";
import {
    CATEGORIAS, CATEGORIA_LABEL, CATEGORIAS_CON_FIN, COLORES, CONTRASTE
} from "./evento.constants";
import type { IEvento, EventoFormData } from "../types/evento.type";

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
    titulo: '',
    descripcion: '',
    fechaInicio: '',
    fechaFin: '',
    todoElDia: false,
    categoria: ''
};

const pad = (n: number) => String(n).padStart(2, '0');

// ISO (UTC) -> "YYYY-MM-DDTHH:mm" en hora LOCAL, que es lo que espera <input type="datetime-local">
const toLocalInput = (iso?: string | null) => {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

// Clic en un día ("2026-11-20") o en una hora ("2026-11-20T14:30:00-03:00")
const fromDateClick = (dateStr: string) =>
    dateStr.length > 10 ? dateStr.slice(0, 16) : `${dateStr}T09:00`;

// Valor local del input -> ISO para guardar
const toISO = (local: string) => (local ? new Date(local).toISOString() : '');

const buildInitial = (evento?: IEvento | null, fecha?: string | null): EventoFormData => {
    if (evento) {
        return {
            titulo: evento.titulo,
            descripcion: evento.descripcion || '',
            fechaInicio: toLocalInput(evento.fechaInicio),
            fechaFin: toLocalInput(evento.fechaFin),
            todoElDia: evento.todoElDia,
            categoria: evento.categoria,
        };
    }
    return { ...EMPTY, fechaInicio: fecha ? fromDateClick(fecha) : '' };
};

type ModalProps = Pick<Props, 'editingEvento' | 'fechaSeleccionada' | 'onClose' | 'onSave' | 'onDelete'>;


const EventoModal = ({ editingEvento, fechaSeleccionada, onClose, onSave, onDelete }: ModalProps) => {
    const [formData, setFormData] = useState<EventoFormData>(() => buildInitial(editingEvento, fechaSeleccionada));
    const [submitting, setSubmitting] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);

    const handleChange = (f: keyof EventoFormData, v: string | boolean) => {
        if (f === 'categoria') {
            const categoria = v as EventoFormData['categoria'];
            setFormData(p => ({
                ...p,
                categoria,
                fechaFin: CATEGORIAS_CON_FIN.includes(categoria) ? p.fechaFin : ''
            }));
            return;
        }

        if (f === 'todoElDia') {
            setFormData(p => ({ ...p, todoElDia: Boolean(v) }));
            return;
        }

        setFormData(p => ({ ...p, [f]: String(v) }));
    };

    const requiereFechaFin = CATEGORIAS_CON_FIN.includes(formData.categoria);
    const finInvalido = requiereFechaFin && !!formData.fechaFin && formData.fechaFin < formData.fechaInicio;
    const valid = formData.titulo.trim() && formData.fechaInicio && formData.categoria && !finInvalido;

    const color = formData.categoria ? COLORES[formData.categoria] : '#1D9E75';

    const close = () => {
        if (!submitting) onClose();
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!valid || submitting) return;
        setSubmitting(true);
        await onSave({
            ...formData,
            fechaInicio: toISO(formData.fechaInicio),
            fechaFin: toISO(formData.fechaFin),
        });
        setSubmitting(false);
    };

    const handleDelete = async () => {
        if (!editingEvento || !onDelete || submitting) return;
        setSubmitting(true);
        await onDelete(editingEvento._id);
        setSubmitting(false);
    };

    return (
        <motion.div
            className="enfermedad-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.div
                className="enfermedad-modal-content evento-modal"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                onClick={e => e.stopPropagation()}
            >
                {/* Barra con el color de la categoría */}
                <div className="evento-modal-bar" style={{ background: color }} />

                <div className="enfermedad-modal-header">
                    <div className="enfermedad-modal-icon" style={{ background: `${color}22`, color }}>
                        <Calendar size={22} />
                    </div>
                    <div>
                        <h3>{editingEvento ? 'Editar evento' : 'Nuevo evento'}</h3>
                        <h5>Calendario</h5>
                    </div>
                    <button type="button" className="enfermedad-modal-close" onClick={close} aria-label="Cerrar">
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
                            onChange={e => handleChange('titulo', e.target.value)}
                        />
                    </div>

                    {/* Categoría con su color */}
                    <div className="enfermedad-form-group">
                        <label>Categoría *</label>
                        <div className="evento-chip-group" role="radiogroup" aria-label="Categoría">
                            {CATEGORIAS.map(cat => (
                                <button
                                    key={cat}
                                    type="button"
                                    role="radio"
                                    aria-checked={formData.categoria === cat}
                                    className={`evento-chip ${formData.categoria === cat ? 'is-active' : ''}`}
                                    style={{ '--cat-color': COLORES[cat], '--cat-text': CONTRASTE[cat] } as CSSProperties}
                                    onClick={() => handleChange('categoria', cat)}
                                >
                                    <span className="evento-chip-dot" />
                                    {CATEGORIA_LABEL[cat]}
                                </button>
                            ))}
                        </div>
                    </div>

                    <label className="evento-check">
                        <input
                            type="checkbox"
                            checked={formData.todoElDia}
                            onChange={e => handleChange('todoElDia', e.target.checked)}
                        />
                        <span>Todo el día</span>
                    </label>

                    <div className="enfermedad-form-row">
                        <div className="enfermedad-form-group">
                            <label>Inicio *</label>
                            <input
                                type="datetime-local"
                                className="enfermedad-input"
                                value={formData.fechaInicio}
                                onChange={e => handleChange('fechaInicio', e.target.value)}
                            />
                        </div>

                        {requiereFechaFin && (
                            <div className="enfermedad-form-group">
                                <label>Fin (opcional)</label>
                                <input
                                    type="datetime-local"
                                    className="enfermedad-input"
                                    value={formData.fechaFin}
                                    onChange={e => handleChange('fechaFin', e.target.value)}
                                />
                            </div>
                        )}
                    </div>

                    {finInvalido && (
                        <small className="evento-error">La fecha de fin no puede ser anterior al inicio.</small>
                    )}

                    <div className="enfermedad-form-group">
                        <label>Descripción</label>
                        <textarea
                            className="enfermedad-input enfermedad-textarea"
                            value={formData.descripcion}
                            onChange={e => handleChange('descripcion', e.target.value)}
                        />
                    </div>

                    <div className="evento-modal-actions">
                        {/* Eliminar: solo al editar un evento existente */}
                        {editingEvento && onDelete && (
                            confirmDelete ? (
                                <div className="enfermedad-confirm">
                                    <span>¿Eliminar este evento?</span>
                                    <button
                                        type="button"
                                        className="enfermedad-btn-action enfermedad-btn-danger"
                                        onClick={handleDelete}
                                        disabled={submitting}
                                    >
                                        Sí
                                    </button>
                                    <button
                                        type="button"
                                        className="enfermedad-btn-action enfermedad-btn-cancel"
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
                            <button type="button" className="enfermedad-btn enfermedad-btn-secondary" onClick={close}>
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="enfermedad-btn enfermedad-btn-primary"
                                disabled={!valid || submitting}
                            >
                                {editingEvento ? <Save size={18} /> : <Plus size={18} />}
                                {submitting ? 'Guardando...' : editingEvento ? 'Guardar cambios' : 'Guardar'}
                            </button>
                        </div>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    );
};

export const EventoForm = ({
    isOpen, editingEvento, fechaSeleccionada, showTrigger = true,
    onOpen, onClose, onSave, onDelete
}: Props) => (
    <>
        {showTrigger && (
            <button className="btn-add-enfermedad" onClick={onOpen} type="button">
                <Plus size={18} /><span>Nuevo evento</span>
            </button>
        )}

        <AnimatePresence>
            {isOpen && (
                <EventoModal
                    key={editingEvento?._id ?? `nuevo-${fechaSeleccionada ?? ''}`}
                    editingEvento={editingEvento}
                    fechaSeleccionada={fechaSeleccionada}
                    onClose={onClose}
                    onSave={onSave}
                    onDelete={onDelete}
                />
            )}
        </AnimatePresence>
    </>
);