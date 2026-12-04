import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X, Wallet } from "lucide-react";
import type { IGasto, GastoFormData } from "../types/gasto.type";


interface Props {
    editingGasto?: IGasto | null;
    onSave: (formData: GastoFormData) => Promise<boolean>;
    onCancel: () => void;
}

const EMPTY: GastoFormData = { categoria: '', descripcion: '', monto: 0, fecha: '', metodoPago: 'efectivo' };

export const GastoForm = ({ editingGasto, onSave, onCancel }: Props) => {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState<GastoFormData>(EMPTY);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (editingGasto) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormData({
                categoria: editingGasto.categoria,
                descripcion: editingGasto.descripcion,
                monto: editingGasto.monto,
                fecha: editingGasto.fecha ? editingGasto.fecha.slice(0, 10) : '',
                metodoPago: editingGasto.metodoPago || 'efectivo',
            });
            setOpen(true);
        }
    }, [editingGasto]);

    const handleChange = (field: keyof GastoFormData, value: string | number) => {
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

    const isValid = formData.descripcion.trim().length > 0 && formData.monto > 0 && formData.fecha !== '' && formData.categoria !== '';

    return (
        <>
            <button className="btn-add-enfermedad" onClick={() => setOpen(true)} type="button">
                <Plus size={18} />
                <span>{editingGasto ? 'Editar gasto' : 'Nuevo gasto'}</span>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div className="enfermedad-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <motion.div className="enfermedad-modal-content" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
                            <div className="enfermedad-modal-header">
                                <div className="enfermedad-modal-icon"><Wallet size={22} /></div>
                                <div>
                                    <h3>{editingGasto ? 'Editar gasto' : 'Nuevo gasto'}</h3>
                                    <h5>Registrá el gasto de tu mascota</h5>
                                </div>
                                <button type="button" className="enfermedad-modal-close" onClick={handleClose} disabled={isSubmitting}>
                                    <X size={22} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="enfermedad-modal-body">
                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Categoría *</label>
                                        <select className="enfermedad-input" value={formData.categoria} onChange={(e) => handleChange('categoria', e.target.value)}>
                                            <option value="">Seleccionar</option>
                                            <option value="alimento">Alimento</option>
                                            <option value="veterinaria">Veterinaria</option>
                                            <option value="medicamentos">Medicamentos</option>
                                            <option value="juguetes">Juguetes</option>
                                            <option value="higiene">Higiene</option>
                                            <option value="peluqueria">Peluquería</option>
                                            <option value="otros">Otros</option>
                                        </select>
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Fecha *</label>
                                        <input type="date" className="enfermedad-input" value={formData.fecha} onChange={(e) => handleChange('fecha', e.target.value)} />
                                    </div>
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Descripción *</label>
                                    <input type="text" className="enfermedad-input" placeholder="Ej: Bolsa de balanceado" value={formData.descripcion} onChange={(e) => handleChange('descripcion', e.target.value)} />
                                </div>

                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Monto *</label>
                                        <input type="number" className="enfermedad-input" placeholder="0.00" value={formData.monto || ''} onChange={(e) => handleChange('monto', Number(e.target.value))} />
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Método de pago</label>
                                        <select className="enfermedad-input" value={formData.metodoPago} onChange={(e) => handleChange('metodoPago', e.target.value)}>
                                            <option value="efectivo">Efectivo</option>
                                            <option value="tarjeta">Tarjeta</option>
                                            <option value="transferencia">Transferencia</option>
                                            <option value="otro">Otro</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="enfermedad-modal-actions">
                                    <button type="submit" className="enfermedad-btn enfermedad-btn-primary" disabled={!isValid || isSubmitting}>
                                        <Plus size={18} /> {isSubmitting ? 'Guardando...' : (editingGasto ? 'Guardar cambios' : 'Guardar')}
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