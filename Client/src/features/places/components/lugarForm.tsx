/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X, MapPin } from "lucide-react";
import type { ILugar, LugarFormData } from "../types/lugar.type";
import { usePetContext } from "../../enfermedades/context/petContext";


interface Props {
    editingLugar?: ILugar | null;
    onSave: (d: LugarFormData) => Promise<boolean>;
    onCancel: () => void;
}

const EMPTY: LugarFormData = {
    nombre: '', categoria: '', direccion: '', telefono: '', petIds: [], notas: ''
};

export const LugarForm = ({ editingLugar, onSave, onCancel }: Props) => {
    const { pets } = usePetContext();
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState<LugarFormData>(EMPTY);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (editingLugar) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormData({
                nombre: editingLugar.nombre,
                categoria: editingLugar.categoria,
                direccion: editingLugar.direccion || '',
                telefono: editingLugar.telefono || '',
                petIds: editingLugar.petIds.map(p => p._id),
                notas: editingLugar.notas || ''
            });
            setOpen(true);
        }
    }, [editingLugar]);

    const handleClose = () => {
        if (submitting) return;
        setOpen(false);
        setFormData(EMPTY);
        onCancel();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        const ok = await onSave(formData);
        setSubmitting(false);
        if (ok) { setOpen(false); setFormData(EMPTY); onCancel(); }
    };

    const handleTogglePet = (id: string) => {
        setFormData(prev => ({
            ...prev,
            petIds: prev.petIds.includes(id) ? prev.petIds.filter(p => p !== id) : [...prev.petIds, id]
        }));
    };

    const isValid = formData.nombre.trim() !== '' && formData.categoria !== '';

    return (
        <>
            <button className="btn-add-enfermedad" onClick={() => setOpen(true)} type="button">
                <Plus size={18} /><span>Agregar Lugar</span>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div className="enfermedad-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <motion.div className="enfermedad-modal-content" onClick={e => e.stopPropagation()}>
                            <div className="enfermedad-modal-header">
                                <div className="enfermedad-modal-icon"><MapPin size={22} /></div>
                                <div><h3>{editingLugar ? 'Editar Lugar' : 'Nuevo Lugar'}</h3></div>
                                <button type="button" className="enfermedad-modal-close" onClick={handleClose}><X size={22} /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="enfermedad-modal-body">
                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Nombre *</label>
                                        <input type="text" className="enfermedad-input" required value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} />
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Categoría *</label>
                                        <select className="enfermedad-input" required value={formData.categoria} onChange={e => setFormData({...formData, categoria: e.target.value as any})}>
                                            <option value="">Seleccionar</option>
                                            <option value="veterinaria">Veterinaria</option>
                                            <option value="parque">Parque</option>
                                            <option value="petshop">Pet Shop</option>
                                            <option value="peluqueria">Peluquería</option>
                                            <option value="otros">Otros</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Dirección</label>
                                        <input type="text" className="enfermedad-input" value={formData.direccion} onChange={e => setFormData({...formData, direccion: e.target.value})} />
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Teléfono</label>
                                        <input type="text" className="enfermedad-input" value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})} />
                                    </div>
                                </div>
                                
                                <div className="enfermedad-form-group">
                                    <label>¿Con qué mascotas vas?</label>
                                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
                                        {pets.map(p => (
                                            <button
                                                key={p._id} type="button"
                                                onClick={() => handleTogglePet(p._id)}
                                                style={{
                                                    padding: '6px 12px', borderRadius: 20, border: '1px solid #ddd', cursor: 'pointer',
                                                    background: formData.petIds.includes(p._id) ? '#1D9E75' : '#fff',
                                                    color: formData.petIds.includes(p._id) ? '#fff' : '#333'
                                                }}
                                            >
                                                {p.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Notas</label>
                                    <textarea className="enfermedad-input enfermedad-textarea" placeholder="Ej: El Dr. Pérez atiende los martes..." value={formData.notas} onChange={e => setFormData({...formData, notas: e.target.value})} />
                                </div>

                                <div className="enfermedad-modal-actions">
                                    <button type="submit" className="enfermedad-btn enfermedad-btn-primary" disabled={!isValid || submitting}>
                                        {submitting ? 'Guardando...' : (editingLugar ? 'Guardar cambios' : 'Guardar')}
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