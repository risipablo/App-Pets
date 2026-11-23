import { useState } from "react";
import { Pencil, Trash2, ClipboardClock } from "lucide-react";
import { ClipLoader } from "react-spinners";
import type { HistorialRowProps } from "../types/historial.type";


const getTipoLabel = (tipo: string) => {
    switch (tipo) {
        case 'consulta': return 'Consulta';
        case 'vacuna': return 'Vacuna';
        case 'cirugia': return 'Cirugía';
        case 'desparasitacion': return 'Desparasitación';
        case 'control': return 'Control';
        default: return 'Otro';
    }
};

export const HistorialRow = ({ historial, loading, onEdit, onDelete }: HistorialRowProps) => {
    const [confirmId, setConfirmId] = useState<string | null>(null);

    if (loading) {
        return <div className="enfermedad-loading"><ClipLoader color="#1D9E75" size={40} /><p>Cargando...</p></div>;
    }

    if (!historial.length) {
        return (
            <div className="enfermedad-empty">
                <ClipboardClock size={64} />
                <h3>Sin registros médicos</h3>
                <p>Agregá el primer registro de historial médico</p>
            </div>
        );
    }

    return (
        <div className="enfermedad-list">
            {historial.map((h) => (
                <div key={h._id} className="enfermedad-card">
                    <div className="enfermedad-card-header">
                        <div className="enfermedad-card-title">
                            <ClipboardClock size={20} />
                            <h3>{h.titulo}</h3>
                        </div>
                        <span className="enfermedad-gravedad-badge gravedad-leve">
                            {getTipoLabel(h.tipo)}
                        </span>
                    </div>

                    <div className="enfermedad-card-body">
                        <div className="enfermedad-info-row">
                            <div className="enfermedad-info">
                                <label>Fecha</label>
                                <p>{new Date(h.fecha).toLocaleDateString('es-AR')}</p>
                            </div>
                            {h.veterinario && (
                                <div className="enfermedad-info">
                                    <label>Veterinario</label>
                                    <p>{h.veterinario}</p>
                                </div>
                            )}
                            {h.clinica && (
                                <div className="enfermedad-info">
                                    <label>Clínica</label>
                                    <p>{h.clinica}</p>
                                </div>
                            )}
                            {h.costo ? (
                                <div className="enfermedad-info">
                                    <label>Costo</label>
                                    <p>${h.costo.toLocaleString('es-AR')}</p>
                                </div>
                            ) : null}
                        </div>

                        {h.descripcion && (
                            <div className="enfermedad-info">
                                <label>Descripción</label>
                                <p>{h.descripcion}</p>
                            </div>
                        )}
                    </div>

                    <div className="enfermedad-card-footer">
                        <button className="enfermedad-btn-action enfermedad-btn-edit" onClick={() => onEdit(h)} type="button">
                            <Pencil size={16} /> Editar
                        </button>

                        {confirmId === h._id ? (
                            <div className="enfermedad-confirm">
                                <span>¿Eliminar?</span>
                                <button className="enfermedad-btn-action enfermedad-btn-danger" onClick={() => { onDelete(h._id); setConfirmId(null); }}>Sí</button>
                                <button className="enfermedad-btn-action enfermedad-btn-cancel" onClick={() => setConfirmId(null)}>No</button>
                            </div>
                        ) : (
                            <button className="enfermedad-btn-action enfermedad-btn-delete" onClick={() => setConfirmId(h._id)} type="button">
                                <Trash2 size={16} /> Eliminar
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};