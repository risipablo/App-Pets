import { useState } from "react";
import {
    Pencil, Trash2, HeartPulse, ClipboardList,
    CalendarDays, Activity, Stethoscope, Pill, FileText, StickyNote
} from "lucide-react";
import { ClipLoader } from "react-spinners";
import type { EnfermedadRowProps, IEnfermedad } from "../types/enfermedades.type";
import "../style/enfermedad.css";

const getGravedadClass = (gravedad: IEnfermedad['gravedad']) => {
    if (gravedad === 'grave') return 'gravedad-grave';
    if (gravedad === 'moderada') return 'gravedad-moderada';
    return 'gravedad-leve';
};

const getEstadoLabel = (e: IEnfermedad['estado']) => {
    switch (e) {
        case 'activa': return 'Activa';
        case 'en_tratamiento': return 'En tratamiento';
        case 'recuperada': return 'Recuperada';
        case 'cronica': return 'Crónica';
        default: return e;
    }
};

const getEstadoClass = (e: IEnfermedad['estado']) => {
    switch (e) {
        case 'activa': return 'estado-activa';
        case 'en_tratamiento': return 'estado-tratamiento';
        case 'recuperada': return 'estado-recuperada';
        case 'cronica': return 'estado-cronica';
        default: return '';
    }
};

export const EnfermedadRow = ({ enfermedades, loading, onEdit, onDelete }: EnfermedadRowProps) => {
    const [confirmId, setConfirmId] = useState<string | null>(null);

    if (loading) {
        return <div className="enfermedad-loading"><ClipLoader color="#1D9E75" size={40} /><p>Cargando...</p></div>;
    }

    if (!enfermedades.length) {
        return (
            <div className="enfermedad-empty">
                <ClipboardList size={64} />
                <h3>Sin enfermedades registradas</h3>
                <p>Registrá la primera enfermedad de tu mascota</p>
            </div>
        );
    }

    return (
        <div className="enfermedad-list">
            {enfermedades.map((e) => (
                <div key={e._id} className={`enfermedad-card enfermedad-card--${e.gravedad}`}>

                    {/* Header */}
                    <div className="enfermedad-card-header">
                        <div className="enfermedad-card-title">
                            <div className="enfermedad-card-icon">
                                <HeartPulse size={20} />
                            </div>
                            <h3>{e.nombre}</h3>
                        </div>
                        <span className={`enfermedad-gravedad-badge ${getGravedadClass(e.gravedad)}`}>
                            {e.gravedad.charAt(0).toUpperCase() + e.gravedad.slice(1)}
                        </span>
                    </div>

                    <div className="enfermedad-card-body">

                        {/* Datos principales en una sola franja */}
                        <div className="enfermedad-meta">
                            <div className="enfermedad-meta-item">
                                <div className="enfermedad-meta-icon"><CalendarDays size={16} /></div>
                                <div className="enfermedad-meta-text">
                                    <span className="enfermedad-meta-label">Diagnóstico</span>
                                    <p>{new Date(e.fechaDiagnostico).toLocaleDateString('es-AR')}</p>
                                </div>
                            </div>

                            <div className="enfermedad-meta-item">
                                <div className="enfermedad-meta-icon"><Activity size={16} /></div>
                                <div className="enfermedad-meta-text">
                                    <span className="enfermedad-meta-label">Estado</span>
                                    <span className={`enfermedad-estado-badge ${getEstadoClass(e.estado)}`}>
                                        {getEstadoLabel(e.estado)}
                                    </span>
                                </div>
                            </div>

                            {e.veterinario && (
                                <div className="enfermedad-meta-item">
                                    <div className="enfermedad-meta-icon"><Stethoscope size={16} /></div>
                                    <div className="enfermedad-meta-text">
                                        <span className="enfermedad-meta-label">Veterinario</span>
                                        <p>{e.veterinario}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Descripción y observaciones lado a lado */}
                        {(e.descripcion || e.notas) && (
                            <div className="enfermedad-notes">
                                {e.descripcion && (
                                    <div className="enfermedad-note">
                                        <span className="enfermedad-note-label">
                                            <FileText size={14} /> Descripción
                                        </span>
                                        <p>{e.descripcion}</p>
                                    </div>
                                )}

                                {e.notas && (
                                    <div className="enfermedad-note enfermedad-note--obs">
                                        <span className="enfermedad-note-label">
                                            <StickyNote size={14} /> Observaciones
                                        </span>
                                        <p>{e.notas}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Medicamentos */}
                        {e.medicamentos && e.medicamentos.length > 0 && (
                            <div className="enfermedad-meds">
                                <span className="enfermedad-meds-label">
                                    <Pill size={14} /> Medicamentos
                                </span>
                                <div className="enfermedad-tags">
                                    {e.medicamentos.map((m, i) => (
                                        <span key={i} className="enfermedad-tag">{m}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="enfermedad-card-footer">
                        <button className="enfermedad-btn-action enfermedad-btn-edit" onClick={() => onEdit(e)} type="button">
                            <Pencil size={16} /> Editar
                        </button>

                        {confirmId === e._id ? (
                            <div className="enfermedad-confirm">
                                <span>¿Eliminar?</span>
                                <button
                                    className="enfermedad-btn-action enfermedad-btn-danger"
                                    onClick={() => { onDelete(e._id); setConfirmId(null); }}
                                    type="button"
                                >
                                    Sí
                                </button>
                                <button
                                    className="enfermedad-btn-action enfermedad-btn-cancel"
                                    onClick={() => setConfirmId(null)}
                                    type="button"
                                >
                                    No
                                </button>
                            </div>
                        ) : (
                            <button className="enfermedad-btn-action enfermedad-btn-delete" onClick={() => setConfirmId(e._id)} type="button">
                                <Trash2 size={16} /> Eliminar
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};