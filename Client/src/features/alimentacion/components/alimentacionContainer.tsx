import { useState } from "react";
import { useAlimentacion } from "../hook/useAlimentacion";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X, Beef, Trash2, Pencil } from "lucide-react";
import type { IAlimentacion, AlimentacionFormData } from "../types/alimentacion.type";


export const AlimentacionContainer = ({ petId }: { petId: string | null }) => {
    const { alimentaciones, loading, addAlimentacion, editAlimentacion, deleteAlimentacion } = useAlimentacion(petId);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<IAlimentacion | null>(null);
    
    const EMPTY_FORM: AlimentacionFormData = {
        marca: '', tipo: '', kilos: '', cantidadGramos: 0, vecesAlDia: 1, notas: ''
    };

    const [formData, setFormData] = useState<AlimentacionFormData>(EMPTY_FORM);

    const handleOpenAdd = () => {
        setEditing(null);
        setFormData(EMPTY_FORM);
        setOpen(true);
    };

    const handleOpenEdit = (alimentacion: IAlimentacion) => {
        setEditing(alimentacion);
        setFormData({
            marca: alimentacion.marca,
            tipo: alimentacion.tipo,
            kilos: alimentacion.kilos,
            cantidadGramos: alimentacion.cantidadGramos,
            vecesAlDia: alimentacion.vecesAlDia,
            notas: alimentacion.notas || ''
        });
        setOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const ok = editing 
            ? await editAlimentacion(editing._id, formData)
            : await addAlimentacion(formData);
            
        if (ok) { 
            setOpen(false); 
            setFormData(EMPTY_FORM); 
            setEditing(null);
        }
    };

    if (loading) return <p>Cargando...</p>;
    
    const activa = alimentaciones.find(a => a.activo);
    const historial = alimentaciones.filter(a => !a.activo);

    return (
        <>
            <div className="enfermedad-toolbar">
                <button className="btn-add-enfermedad" onClick={handleOpenAdd}>
                    <Plus size={18} /><span>Actualizar Dieta</span>
                </button>
            </div>

            {activa ? (
                <div className="enfermedad-card" style={{ border: '2px solid #1D9E75' }}>
                    <div className="enfermedad-card-header">
                        <div className="enfermedad-card-title"><Beef size={20} /><h3>Dieta Actual</h3></div>
                        <div style={{ display: 'flex', gap: 8 }}>
                            <button onClick={() => handleOpenEdit(activa)} className="enfermedad-btn-action enfermedad-btn-edit" title="Editar"><Pencil size={16}/></button>
                            <button onClick={() => deleteAlimentacion(activa._id)} className="enfermedad-btn-action enfermedad-btn-delete" title="Eliminar"><Trash2 size={16}/></button>
                        </div>
                    </div>
                    <div className="enfermedad-card-body">
                        <div className="enfermedad-info-row">
                            <div className="enfermedad-info"><label>Marca</label><p>{activa.marca}</p></div>
                            <div className="enfermedad-info"><label>Kilos</label><p>{activa.kilos}kg</p></div>
                            <div className="enfermedad-info"><label>Tipo</label><p style={{textTransform:'capitalize'}}>{activa.tipo}</p></div>
                            <div className="enfermedad-info"><label>Ración</label><p>{activa.cantidadGramos}g ({activa.vecesAlDia} veces/día)</p></div>
                        </div>
                        {activa.notas && <div className="enfermedad-info"><label>Notas</label><p>{activa.notas}</p></div>}
                    </div>
                </div>
            ) : (
                <div className="enfermedad-empty"><Beef size={48} /><h3>Sin dieta registrada</h3></div>
            )}

            {historial.length > 0 && (
                <div style={{ marginTop: 30 }}>
                    <h3 className="dash-section-title">Historial de dietas</h3>
                    <div className="enfermedad-list">
                        {historial.map(h => (
                            <div key={h._id} className="enfermedad-card" style={{ opacity: 0.7 }}>
                                <div className="enfermedad-card-header">
                                    <div className="enfermedad-card-title"><h3>{h.marca}</h3></div>
                                    <div style={{ display: 'flex', gap: 8 }}>
                                        <button onClick={() => handleOpenEdit(h)} className="enfermedad-btn-action enfermedad-btn-edit"><Pencil size={14}/></button>
                                        <button onClick={() => deleteAlimentacion(h._id)} className="enfermedad-btn-action enfermedad-btn-delete"><Trash2 size={14}/></button>
                                    </div>
                                </div>
                                <div className="enfermedad-card-body" style={{ paddingBottom: 16 }}>
                                    <p style={{ margin: 0, fontSize: 13 }}>{h.kilos}kg - {h.cantidadGramos}g ({h.vecesAlDia}x día)</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <AnimatePresence>
                {open && (
                    <motion.div className="enfermedad-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <motion.div className="enfermedad-modal-content" onClick={e => e.stopPropagation()}>
                            <div className="enfermedad-modal-header">
                                <div className="enfermedad-modal-icon"><Beef size={22} /></div>
                                <div><h3>{editing ? 'Editar Dieta' : 'Nueva Dieta'}</h3></div>
                                <button type="button" className="enfermedad-modal-close" onClick={() => setOpen(false)}><X size={22} /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="enfermedad-modal-body">
                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Marca *</label>
                                        <input type="text" className="enfermedad-input" required value={formData.marca} onChange={e => setFormData({...formData, marca: e.target.value})} />
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Peso de la bolsa (kg) *</label>
                                        <input type="text" className="enfermedad-input" placeholder="Ej: 15kg, 3kg" required value={formData.kilos} onChange={e => setFormData({...formData, kilos: e.target.value})} />
                                    </div>
                                </div>
                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Tipo *</label>
                                        <select className="enfermedad-input" required value={formData.tipo} onChange={e => setFormData({...formData, tipo: e.target.value as AlimentacionFormData['tipo']})}>
                                            <option value="">Seleccionar</option>
                                            <option value="seco">Seco</option>
                                            <option value="humedo">Húmedo</option>
                                            <option value="mixto">Mixto</option>
                                            <option value="barf">BARF</option>
                                        </select>
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Ración diaria (gramos) *</label>
                                        <input type="number" className="enfermedad-input" required value={formData.cantidadGramos || ''} onChange={e => setFormData({...formData, cantidadGramos: Number(e.target.value)})} />
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Veces al día *</label>
                                        <input type="number" className="enfermedad-input" required value={formData.vecesAlDia || ''} onChange={e => setFormData({...formData, vecesAlDia: Number(e.target.value)})} />
                                    </div>
                                </div>
                                <div className="enfermedad-form-group">
                                    <label>Notas</label>
                                    <textarea className="enfermedad-input" placeholder="Alergias, observaciones..." value={formData.notas} onChange={e => setFormData({...formData, notas: e.target.value})} />
                                </div>
                                <div className="enfermedad-modal-actions">
                                    <button type="submit" className="enfermedad-btn enfermedad-btn-primary">{editing ? 'Guardar Cambios' : 'Guardar Dieta'}</button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};