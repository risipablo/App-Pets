import { useState } from "react";
import { Pencil, Trash2, HeartPulse, ClipboardList, Stethoscope, CalendarDays, Pill, FileText } from "lucide-react";
import { ClipLoader } from "react-spinners";
import type { EnfermedadRowProps, IEnfermedad } from "../types/enfermedades.type";
import '../style/enfermedad.css';


const getGravedadBadge = (gravedad: IEnfermedad['gravedad']) => {
    if (gravedad === 'grave') return 'gravedad-grave';
    if (gravedad === 'moderada') return 'gravedad-moderada';
    return 'gravedad-leve';
};


const getGravedadCard = (gravedad: IEnfermedad['gravedad']) => {
    if (gravedad === 'grave') return 'enfermedad-card--grave';
    if (gravedad === 'moderada') return 'enfermedad-card--moderada';
    return 'enfermedad-card--leve';
};


const getEstadoBadge = (estado: IEnfermedad['estado']) => {
    switch (estado) {
        case 'activa': return 'estado-activa';
        case 'en_tratamiento': return 'estado-tratamiento';
        case 'cronica': return 'estado-cronica';
        case 'recuperada': return 'estado-recuperada';
        default: return '';
    }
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

export const EnfermedadRow = ({ enfermedades, loading, onEdit, onDelete }: EnfermedadRowProps) => {
    const [confirmId, setConfirmId] = useState<string | null>(null);

    if (loading) {
        return <div className="enfermedad-loading"><ClipLoader color="#1D9E75" size={40} /><p>Cargando...</p></div>;
    }

    if (!enfermedades.length) {
        return (
            <div className="enfermedad-empty">
                <ClipboardList size={64} />
                <h3>Sin resultados</h3>
                <p>No hay enfermedades que coincidan con este filtro.</p>
            </div>
        );
    }

    return (
        <div className="enfermedad-list">
            {enfermedades.map((e) => (
                <div key={e._id} className={`enfermedad-card ${getGravedadCard(e.gravedad)}`}>
                    
                    {/* HEADER */}
                    <div className="enfermedad-card-header">
                        <div className="enfermedad-card-title">
                            <div className="enfermedad-card-icon">
                                <HeartPulse size={20} />
                            </div>
                            <h3>{e.nombre}</h3>
                        </div>
                        <span className={`enfermedad-gravedad-badge ${getGravedadBadge(e.gravedad)}`}>
                            {e.gravedad.charAt(0).toUpperCase() + e.gravedad.slice(1)}
                        </span>
                    </div>

                    {/* BODY */}
                    <div className="enfermedad-card-body">
                        
                        {/* Franja de Meta (Fecha, Vet, Estado) */}
                        <div className="enfermedad-meta">
                            <div className="enfermedad-meta-item">
                                <div className="enfermedad-meta-icon">
                                    <CalendarDays size={16} />
                                </div>
                                <div className="enfermedad-meta-text">
                                    <span className="enfermedad-meta-label">Diagnóstico</span>
                                    <p>{new Date(e.fechaDiagnostico).toLocaleDateString('es-AR')}</p>
                                </div>
                            </div>

                            {e.veterinario && (
                                <div className="enfermedad-meta-item">
                                    <div className="enfermedad-meta-icon">
                                        <Stethoscope size={16} />
                                    </div>
                                    <div className="enfermedad-meta-text">
                                        <span className="enfermedad-meta-label">Veterinario</span>
                                        <p>{e.veterinario}</p>
                                    </div>
                                </div>
                            )}

                            <div className="enfermedad-meta-item">
                                <div className="enfermedad-meta-icon">
                                    <HeartPulse size={16} />
                                </div>
                                <div className="enfermedad-meta-text">
                                    <span className="enfermedad-meta-label">Estado</span>
                                    <p className={`enfermedad-estado-badge ${getEstadoBadge(e.estado)}`}>
                                        {getEstadoLabel(e.estado)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Descripción y Notas */}
                        {(e.descripcion || e.notas) && (
                            <div className="enfermedad-notes">
                                {e.descripcion && (
                                    <div className="enfermedad-note">
                                        <div className="enfermedad-note-label">
                                            <FileText size={14} /> Descripción
                                        </div>
                                        <p>{e.descripcion}</p>
                                    </div>
                                )}
                                {e.notas && (
                                    <div className="enfermedad-note enfermedad-note--obs">
                                        <div className="enfermedad-note-label">
                                            <FileText size={14} /> Observaciones
                                        </div>
                                        <p>{e.notas}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Medicamentos */}
                        {e.medicamentos && e.medicamentos.length > 0 && (
                            <div className="enfermedad-meds">
                                <span className="enfermedad-meds-label">
                                    <Pill size={14} /> Medicamentos:
                                </span>
                                <div className="enfermedad-tags">
                                    {e.medicamentos.map((m, i) => (
                                        <span key={i} className="enfermedad-tag">{m}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* FOOTER */}
                    <div className="enfermedad-card-footer">
                        <button 
                            className="enfermedad-btn-action enfermedad-btn-edit" 
                            onClick={() => onEdit(e)} 
                            type="button"
                        >
                            <Pencil size={16} /> Editar
                        </button>

                        {confirmId === e._id ? (
                            <div className="enfermedad-confirm">
                                <span>¿Eliminar?</span>
                                <button 
                                    className="enfermedad-btn-action enfermedad-btn-danger" 
                                    onClick={() => { onDelete(e._id); setConfirmId(null); }}
                                >
                                    Sí
                                </button>
                                <button 
                                    className="enfermedad-btn-action enfermedad-btn-cancel" 
                                    onClick={() => setConfirmId(null)}
                                >
                                    No
                                </button>
                            </div>
                        ) : (
                            <button 
                                className="enfermedad-btn-action enfermedad-btn-delete" 
                                onClick={() => setConfirmId(e._id)} 
                                type="button"
                            >
                                <Trash2 size={16} /> Eliminar
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};