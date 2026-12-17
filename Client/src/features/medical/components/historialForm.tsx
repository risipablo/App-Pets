import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X, ClipboardClock } from "lucide-react";
import type { IHistorial, HistorialFormData } from "../types/historial.type";


interface Props {
    editingHistorial?: IHistorial | null;
    onSave: (formData: HistorialFormData) => Promise<boolean>;
    onCancel: () => void;
}

const EMPTY: HistorialFormData = {
    tipo: '', titulo: '', descripcion: '', fecha: '', veterinario: '', clinica: '', costo: 0
};

export const HistorialForm = ({ editingHistorial, onSave, onCancel }: Props) => {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState<HistorialFormData>(EMPTY);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (editingHistorial) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormData({
                tipo: editingHistorial.tipo,
                titulo: editingHistorial.titulo,
                descripcion: editingHistorial.descripcion || '',
                fecha: editingHistorial.fecha ? editingHistorial.fecha.slice(0, 10) : '',
                veterinario: editingHistorial.veterinario || '',
                clinica: editingHistorial.clinica || '',
                costo: editingHistorial.costo || 0,
            });
            setOpen(true);
        }
    }, [editingHistorial]);

    const handleChange = (field: keyof HistorialFormData, value: string | number) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleClose = () => {
        if (isSubmitting) return;
        setOpen(false);
        setFormData(EMPTY);
        onCancel();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        const success = await onSave(formData);
        setIsSubmitting(false);
        if (success) {
            setOpen(false);
            setFormData(EMPTY);
            onCancel();
        }
    };

    const isValid = formData.titulo.trim().length > 0 && formData.fecha !== '' && formData.tipo !== '';

    return (
        <>
            <button className="btn-add-enfermedad" onClick={() => setOpen(true)} type="button">
                <Plus size={18} />
                <span>{editingHistorial ? 'Editar registro' : 'Nuevo registro'}</span>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div className="enfermedad-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <motion.div className="enfermedad-modal-content" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
                            <div className="enfermedad-modal-header">
                                <div className="enfermedad-modal-icon"><ClipboardClock size={22} /></div>
                                <div>
                                    <h3>{editingHistorial ? 'Editar registro' : 'Nuevo registro'}</h3>
                                    <h5>Historial médico</h5>
                                </div>
                                <button type="button" className="enfermedad-modal-close" onClick={handleClose} disabled={isSubmitting}>
                                    <X size={22} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="enfermedad-modal-body">
                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Tipo *</label>
                                        <select className="enfermedad-input" value={formData.tipo} onChange={(e) => handleChange('tipo', e.target.value)}>
                                            <option value="">Seleccionar</option>
                                            <option value="consulta">Consulta</option>
                                            <option value="vacuna">Vacuna</option>
                                            <option value="cirugia">Cirugía</option>
                                            <option value="pastilla">Pastilla</option>
                                            <option value="pipeta">Pipeta</option>
                                            <option value="desparasitacion">Desparasitación</option>
                                            <option value="control">Control</option>
                                            <option value="otro">Otro</option>
                                        </select>
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Fecha *</label>
                                        <input type="date" className="enfermedad-input" value={formData.fecha} onChange={(e) => handleChange('fecha', e.target.value)} />
                                    </div>
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Título *</label>
                                    <input type="text" className="enfermedad-input" placeholder="Ej: Vacuna antirrábica" value={formData.titulo} onChange={(e) => handleChange('titulo', e.target.value)} />
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Descripción</label>
                                    <textarea className="enfermedad-input enfermedad-textarea" value={formData.descripcion} onChange={(e) => handleChange('descripcion', e.target.value)} />
                                </div>

                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Veterinario</label>
                                        <input type="text" className="enfermedad-input" value={formData.veterinario} onChange={(e) => handleChange('veterinario', e.target.value)} />
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Clínica</label>
                                        <input type="text" className="enfermedad-input" value={formData.clinica} onChange={(e) => handleChange('clinica', e.target.value)} />
                                    </div>
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Costo</label>
                                    <input type="number" className="enfermedad-input" value={formData.costo || ''} onChange={(e) => handleChange('costo', Number(e.target.value))} />
                                </div>

                                <div className="enfermedad-modal-actions">
                                    <button type="submit" className="enfermedad-btn enfermedad-btn-primary" disabled={!isValid || isSubmitting}>
                                        <Plus size={18} /> {isSubmitting ? 'Guardando...' : (editingHistorial ? 'Guardar cambios' : 'Guardar')}
                                    </button>
                                    <button type="button" className="enfermedad-btn enfermedad-secondary" onClick={handleClose} disabled={isSubmitting}>
                                        <X size={18} /> Cancelar
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};