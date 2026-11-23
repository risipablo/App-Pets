import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X, HeartPulse } from "lucide-react";
import type { IEnfermedad, EnfermedadFormData } from "../types/enfermedades.type";
import "../style/enfermedad.css";

interface Props {
    editingEnfermedad?: IEnfermedad | null;
    onSave: (formData: EnfermedadFormData) => Promise<boolean>;
    onCancel: () => void;
}

const EMPTY: EnfermedadFormData = {
    nombre: '', descripcion: '', fechaDiagnostico: '',
    gravedad: '', estado: 'activa', medicamentos: '', veterinario: '', notas: ''
};

export const EnfermedadForm = ({ editingEnfermedad, onSave, onCancel }: Props) => {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState<EnfermedadFormData>(EMPTY);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (editingEnfermedad) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormData({
                nombre: editingEnfermedad.nombre || '',
                descripcion: editingEnfermedad.descripcion || '',
                fechaDiagnostico: editingEnfermedad.fechaDiagnostico ? editingEnfermedad.fechaDiagnostico.slice(0, 10) : '',
                gravedad: editingEnfermedad.gravedad || '',
                estado: editingEnfermedad.estado || 'activa',
                medicamentos: (editingEnfermedad.medicamentos || []).join(', '),
                veterinario: editingEnfermedad.veterinario || '',
                notas: editingEnfermedad.notas || '',
            });
            setOpen(true);
        }
    }, [editingEnfermedad]);

    const handleChange = (field: keyof EnfermedadFormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleClose = () => {
        if (isSubmitting) return; // Evita cerrar mientras carga
        setOpen(false);
        setFormData(EMPTY);
        onCancel(); // Limpia el editing en el padre
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); // Previene recarga de página
        setIsSubmitting(true);
        const success = await onSave(formData);
        setIsSubmitting(false);
        
        if (success) {
            setOpen(false);
            setFormData(EMPTY);
            onCancel(); 
        }
    };

    const isValid = formData.nombre.trim().length > 0 && formData.fechaDiagnostico !== '' && formData.gravedad !== '';

    return (
        <>
            <button 
                className="btn-add-enfermedad" 
                onClick={() => setOpen(true)}
                type="button"
            >
                <Plus size={18} />
                <span>{editingEnfermedad ? 'Editar enfermedad' : 'Registrar enfermedad'}</span>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div 
                        className="enfermedad-modal-overlay" 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        // ELIMINADO: onClick={handleClose} (para que no se cierre si haces click afuera sin querer)
                    >
                        <motion.div 
                            className="enfermedad-modal-content" 
                            initial={{ scale: 0.8, opacity: 0 }} 
                            animate={{ scale: 1, opacity: 1 }} 
                            exit={{ scale: 0.8, opacity: 0 }} 
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="enfermedad-modal-header">
                                <div className="enfermedad-modal-icon"><HeartPulse size={22} /></div>
                                <div>
                                    <h3>{editingEnfermedad ? 'Editar enfermedad' : 'Nueva enfermedad'}</h3>
                                    <h5>Registrá los datos clínicos</h5>
                                </div>
                                <button type="button" className="enfermedad-modal-close" onClick={handleClose} disabled={isSubmitting}>
                                    <X size={22} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="enfermedad-modal-body">
                                <div className="enfermedad-form-group">
                                    <label>Nombre *</label>
                                    <input 
                                        type="text" 
                                        className="enfermedad-input" 
                                        placeholder="Ej: Otitis..." 
                                        value={formData.nombre} 
                                        onChange={(e) => handleChange('nombre', e.target.value)} 
                                    />
                                </div>

                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Fecha diagnóstico *</label>
                                        <input 
                                            type="date" 
                                            className="enfermedad-input" 
                                            value={formData.fechaDiagnostico} 
                                            onChange={(e) => handleChange('fechaDiagnostico', e.target.value)} 
                                        />
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Gravedad *</label>
                                        <select 
                                            className="enfermedad-input" 
                                            value={formData.gravedad} 
                                            onChange={(e) => handleChange('gravedad', e.target.value)}
                                        >
                                            <option value="">Seleccionar</option>
                                            <option value="leve">Leve</option>
                                            <option value="moderada">Moderada</option>
                                            <option value="grave">Grave</option>
                                        </select>
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Estado</label>
                                        <select 
                                            className="enfermedad-input" 
                                            value={formData.estado} 
                                            onChange={(e) => handleChange('estado', e.target.value)}
                                        >
                                            <option value="activa">Activa</option>
                                            <option value="en_tratamiento">En tratamiento</option>
                                            <option value="recuperada">Recuperada</option>
                                            <option value="cronica">Crónica</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Descripción</label>
                                    <textarea 
                                        className="enfermedad-input enfermedad-textarea" 
                                        value={formData.descripcion} 
                                        onChange={(e) => handleChange('descripcion', e.target.value)} 
                                    />
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Medicamentos (separados por coma)</label>
                                    <input 
                                        type="text" 
                                        className="enfermedad-input" 
                                        value={formData.medicamentos} 
                                        onChange={(e) => handleChange('medicamentos', e.target.value)} 
                                    />
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Veterinario</label>
                                    <input 
                                        type="text" 
                                        className="enfermedad-input" 
                                        value={formData.veterinario} 
                                        onChange={(e) => handleChange('veterinario', e.target.value)} 
                                    />
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Notas adicionales</label>
                                    <textarea 
                                        className="enfermedad-input enfermedad-textarea" 
                                        value={formData.notas} 
                                        onChange={(e) => handleChange('notas', e.target.value)} 
                                    />
                                </div>

                                <div className="enfermedad-modal-actions">
                                    <button 
                                        type="submit"
                                        className="enfermedad-btn enfermedad-btn-primary" 
                                        disabled={!isValid || isSubmitting}
                                    >
                                        <Plus size={18} /> 
                                        {isSubmitting ? 'Guardando...' : (editingEnfermedad ? 'Guardar cambios' : 'Registrar')}
                                    </button>
                                    <button 
                                        type="button"
                                        className="enfermedad-btn enfermedad-secondary" 
                                        onClick={handleClose}
                                        disabled={isSubmitting}
                                    >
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