import { useState } from "react";
import type { FormEvent } from "react";
import { useAlimentacion } from "../hook/useAlimentacion";
import { AnimatePresence, motion } from "framer-motion";
import { ClipLoader } from "react-spinners";
import { Plus, X, Beef, Trash2, Pencil, Package, Clock, Utensils, CheckCircle2, RotateCcw } from "lucide-react";
import type { IAlimentacion, AlimentacionFormData } from "../types/alimentacion.type";
import "../style/alimentacion.css"
import "../../enfermedades/style/enfermedad.css"

const EMPTY_FORM: AlimentacionFormData = {
    marca: '', tipo: '', kilos: '', cantidadGramos: 0, vecesAlDia: 1, notas: ''
};

const formatKilos = (k: string) => (/kg/i.test(k) ? k : `${k}kg`);

export const AlimentacionContainer = ({ petId }: { petId: string | null }) => {
    // 🔥 Agregamos toggleAlimentacion
    const { alimentaciones, loading, addAlimentacion, editAlimentacion, toggleAlimentacion, deleteAlimentacion } = useAlimentacion(petId);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<IAlimentacion | null>(null);
    const [confirmId, setConfirmId] = useState<string | null>(null);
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

    const handleSubmit = async (e: FormEvent) => {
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

    if (loading) {
        return <div className="enfermedad-loading"><ClipLoader color="#1D9E75" size={36} /><p>Cargando...</p></div>;
    }

    
    const activas = alimentaciones.filter(a => a.activo);
    const historial = alimentaciones.filter(a => !a.activo);

    const renderItem = (a: IAlimentacion, featured: boolean) => {
        const tipo = a.tipo;

        return (
            <article
                key={a._id}
                className={`alim-card ${featured ? 'alim-card--featured' : 'alim-card--history'}`}
            >
                <div className="alim-header">
                    <div className="alim-title-group">
                        <div className="alim-icon">
                            <Beef size={22} />
                        </div>
                        <div>
                            <h3 className="alim-brand">{a.marca}</h3>
                        </div>
                    </div>
                    <span className={`alim-badge ${featured ? 'alim-badge--active' : 'alim-badge--history'}`}>
                        {featured ? 'Activa' : 'Historial'}
                    </span>
                </div>

                <div className="alim-body">
                    <span className={`alim-tipo alim-tipo--${tipo}`}>
                        <Utensils size={14} />
                        {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
                    </span>

                    <div className="alim-info-row">
                        <div className="alim-info">
                            <span className="alim-info-label">Bolsa</span>
                            <span className="alim-info-value"><Package size={14} style={{display:'inline', marginRight: 4, verticalAlign:'text-bottom'}}/> {formatKilos(a.kilos)}</span>
                        </div>
                        <div className="alim-info">
                            <span className="alim-info-label">Frecuencia</span>
                            <span className="alim-info-value"><Clock size={14} style={{display:'inline', marginRight: 4, verticalAlign:'text-bottom'}}/> {a.vecesAlDia} {a.vecesAlDia === 1 ? 'vez' : 'veces'} al día</span>
                        </div>
                    </div>

                    {a.notas && <p className="alim-notes">{a.notas}</p>}
                </div>

                <div className="alim-footer">
                    <div className="alim-amount">
                        <span className="alim-amount-value">{a.cantidadGramos}</span>
                        <span className="alim-amount-label">g / día</span>
                    </div>

                    {confirmId === a._id ? (
                        <div className="alim-confirm">
                            <span>¿Eliminar?</span>
                            <button
                                type="button"
                                className="alim-confirm-yes"
                                onClick={() => { deleteAlimentacion(a._id); setConfirmId(null); }}
                            >
                                Sí
                            </button>
                            <button
                                type="button"
                                className="alim-confirm-no"
                                onClick={() => setConfirmId(null)}
                            >
                                No
                            </button>
                        </div>
                    ) : (
                        <div className="alim-actions">
                            {/* 🔥 BOTÓN PARA ACTIVAR/DESACTIVAR */}
                            <button
                                type="button"
                                className={`alim-btn ${featured ? 'alim-btn--deactivate' : 'alim-btn--activate'}`}
                                onClick={() => toggleAlimentacion(a._id, !featured)}
                                title={featured ? "Mover al historial" : "Marcar como activa"}
                                style={{ color: featured ? '#ea580c' : '#16a34a', background: featured ? '#fff7ed' : '#f0fdf4' }}
                            >
                                {featured ? <RotateCcw size={16} /> : <CheckCircle2 size={16} />}
                            </button>

                            <button
                                type="button"
                                className="alim-btn alim-btn--edit"
                                onClick={() => handleOpenEdit(a)}
                                title="Editar"
                            >
                                <Pencil size={16} />
                            </button>
                            <button
                                type="button"
                                className="alim-btn alim-btn--delete"
                                onClick={() => setConfirmId(a._id)}
                                title="Eliminar"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    )}
                </div>
            </article>
        );
    };

    return (
        <>
            <div className="enfermedad-toolbar">
                <button className="btn-add-enfermedad" onClick={handleOpenAdd} type="button">
                    <Plus size={18} /><span>Agregar alimento</span>
                </button>
            </div>

            <h3 className="alim-section-title">Dietas Activas</h3>
            {activas.length > 0 ? (
                <div className="alim-grid">
                    {activas.map(a => renderItem(a, true))}
                </div>
            ) : (
                <div className="enfermedad-empty" style={{ padding: '40px 20px' }}>
                    <Beef size={40} />
                    <h3>Sin dietas activas</h3>
                    <p>Hacé clic en "Agregar alimento" para empezar.</p>
                </div>
            )}

            {historial.length > 0 && (
                <>
                    <h3 className="alim-section-title">Historial <span>{historial.length}</span></h3>
                    <div className="alim-grid">
                        {historial.map(h => renderItem(h, false))}
                    </div>
                </>
            )}

            {/* MODAL (Sin cambios) */}
            <AnimatePresence>
                {open && (
                    <motion.div className="enfermedad-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <motion.div className="enfermedad-modal-content" onClick={e => e.stopPropagation()}>
                            <div className="enfermedad-modal-header">
                                <div className="enfermedad-modal-icon"><Beef size={22} /></div>
                                <div><h3>{editing ? 'Editar dieta' : 'Nueva dieta'}</h3></div>
                                <button type="button" className="enfermedad-modal-close" onClick={() => setOpen(false)} aria-label="Cerrar">
                                    <X size={22} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="enfermedad-modal-body">
                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Marca *</label>
                                        <input
                                            type="text"
                                            className="enfermedad-input"
                                            required
                                            value={formData.marca}
                                            onChange={e => setFormData({ ...formData, marca: e.target.value })}
                                        />
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Peso de la bolsa (kg) *</label>
                                        <input
                                            type="text"
                                            className="enfermedad-input"
                                            placeholder="Ej: 15kg, 3kg"
                                            required
                                            value={formData.kilos}
                                            onChange={e => setFormData({ ...formData, kilos: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="enfermedad-form-row">
                                    <div className="enfermedad-form-group">
                                        <label>Tipo *</label>
                                        <select
                                            className="enfermedad-input"
                                            required
                                            value={formData.tipo}
                                            onChange={e => setFormData({ ...formData, tipo: e.target.value as AlimentacionFormData['tipo'] })}
                                        >
                                            <option value="">Seleccionar</option>
                                            <option value="seco">Seco</option>
                                            <option value="humedo">Húmedo</option>
                                            <option value="mixto">Mixto</option>
                                            <option value="barf">BARF</option>
                                        </select>
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Ración diaria (gramos) *</label>
                                        <input
                                            type="number"
                                            className="enfermedad-input"
                                            required
                                            value={formData.cantidadGramos || ''}
                                            onChange={e => setFormData({ ...formData, cantidadGramos: Number(e.target.value) })}
                                        />
                                    </div>
                                    <div className="enfermedad-form-group">
                                        <label>Veces al día *</label>
                                        <input
                                            type="number"
                                            className="enfermedad-input"
                                            required
                                            value={formData.vecesAlDia || ''}
                                            onChange={e => setFormData({ ...formData, vecesAlDia: Number(e.target.value) })}
                                        />
                                    </div>
                                </div>

                                <div className="enfermedad-form-group">
                                    <label>Notas</label>
                                    <textarea
                                        className="enfermedad-input enfermedad-textarea"
                                        placeholder="Alergias, observaciones..."
                                        value={formData.notas}
                                        onChange={e => setFormData({ ...formData, notas: e.target.value })}
                                    />
                                </div>

                                <div className="enfermedad-modal-actions">
                                    <button type="button" className="enfermedad-btn enfermedad-btn-secondary" onClick={() => setOpen(false)}>
                                        Cancelar
                                    </button>
                                    <button type="submit" className="enfermedad-btn enfermedad-btn-primary">
                                        {editing ? 'Guardar cambios' : 'Guardar dieta'}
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