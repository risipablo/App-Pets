import { useState } from "react";
import type { FormEvent } from "react";
import { useAlimentacion } from "../hook/useAlimentacion";
import { AnimatePresence, motion } from "framer-motion";
import { ClipLoader } from "react-spinners";
import { Plus, X, Beef, Trash2, Pencil, Package, Clock } from "lucide-react";
import type { IAlimentacion, AlimentacionFormData } from "../types/alimentacion.type";

const EMPTY_FORM: AlimentacionFormData = {
    marca: '', tipo: '', kilos: '', cantidadGramos: 0, vecesAlDia: 1, notas: ''
};

// Color del chip según el tipo de alimento
const TIPOS: Record<string, { label: string; tone: string }> = {
    seco:   { label: 'Seco',   tone: 'orange' },
    humedo: { label: 'Húmedo', tone: 'blue' },
    mixto:  { label: 'Mixto',  tone: 'purple' },
    barf:   { label: 'BARF',   tone: 'red' },
};

const getTipo = (tipo: string) => TIPOS[tipo] ?? { label: tipo, tone: 'gray' };

// Si el usuario ya escribió "15kg" no repetimos la unidad
const formatKilos = (k: string) => (/kg/i.test(k) ? k : `${k}kg`);

export const AlimentacionContainer = ({ petId }: { petId: string | null }) => {
    const { alimentaciones, loading, addAlimentacion, editAlimentacion, deleteAlimentacion } = useAlimentacion(petId);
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
        return <div className="item-loading"><ClipLoader color="#1D9E75" size={36} /><p>Cargando...</p></div>;
    }

    const activa = alimentaciones.find(a => a.activo);
    const historial = alimentaciones.filter(a => !a.activo);

    // La misma card para la dieta actual y para el historial
    const renderItem = (a: IAlimentacion, featured: boolean) => {
        const tipo = getTipo(a.tipo);

        return (
            <article
                key={a._id}
                className={`item-card ${featured ? 'item-card--featured item-tone-green' : 'item-card--muted item-tone-gray'}`}
            >
                <div className="item-card__icon">
                    <Beef size={20} />
                </div>

                <div className="item-card__body">
                    <div className="item-card__head">
                        <h3 className="item-card__title">{a.marca}</h3>
                        {featured && <span className="item-card__tag">Activa</span>}
                    </div>

                    <div className="item-card__meta">
                        <span className={`item-card__chip item-card__chip--tone item-tone-${tipo.tone}`}>
                            {tipo.label}
                        </span>
                        <span className="item-card__chip">
                            <Package size={13} />
                            {formatKilos(a.kilos)}
                        </span>
                        <span className="item-card__chip">
                            <Clock size={13} />
                            {a.vecesAlDia} {a.vecesAlDia === 1 ? 'vez' : 'veces'} al día
                        </span>
                    </div>

                    {a.notas && <p className="item-card__note">{a.notas}</p>}
                </div>

                <div className="item-card__side">
                    <div className="item-card__amount">
                        <p className="item-card__value">{a.cantidadGramos} g</p>
                        <span className="item-card__value-label">por día</span>
                    </div>

                    {confirmId === a._id ? (
                        <div className="item-card__confirm">
                            <span>¿Eliminar?</span>
                            <button
                                type="button"
                                className="item-card__confirm-yes"
                                onClick={() => { deleteAlimentacion(a._id); setConfirmId(null); }}
                            >
                                Sí
                            </button>
                            <button
                                type="button"
                                className="item-card__confirm-no"
                                onClick={() => setConfirmId(null)}
                            >
                                No
                            </button>
                        </div>
                    ) : (
                        <div className="item-card__actions">
                            <button
                                type="button"
                                className="item-card__btn item-card__btn--edit"
                                onClick={() => handleOpenEdit(a)}
                                title="Editar"
                                aria-label="Editar"
                            >
                                <Pencil size={15} />
                            </button>
                            <button
                                type="button"
                                className="item-card__btn item-card__btn--delete"
                                onClick={() => setConfirmId(a._id)}
                                title="Eliminar"
                                aria-label="Eliminar"
                            >
                                <Trash2 size={15} />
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
                    <Plus size={18} /><span>Actualizar dieta</span>
                </button>
            </div>

            {/* Dieta actual */}
            <h3 className="item-heading">Dieta actual</h3>
            {activa ? (
                <div className="item-list">{renderItem(activa, true)}</div>
            ) : (
                <div className="item-empty">
                    <Beef size={40} />
                    <h3>Sin dieta registrada</h3>
                    <p>Registrá la dieta actual de tu mascota</p>
                </div>
            )}

            {/* Historial */}
            {historial.length > 0 && (
                <>
                    <h3 className="item-heading">Historial de dietas <span>{historial.length}</span></h3>
                    <div className="item-list">
                        {historial.map(h => renderItem(h, false))}
                    </div>
                </>
            )}

            {/* Modal */}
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