import { useState } from "react";
import { MapPin, Trash2, Pencil, Dog, Cat, Phone, PawPrint, FileText } from "lucide-react";

import type { ILugar } from "../types/lugar.type";
import { LUGAR_CATEGORIAS } from "./lugarConstants";

interface Props {
    lugares: ILugar[];
    onEdit: (lugar: ILugar) => void;
    onDelete: (id: string) => void;
}

export const LugarRow = ({ lugares, onEdit, onDelete }: Props) => {
    const [confirmId, setConfirmId] = useState<string | null>(null);

    if (lugares.length === 0) {
        return (
            <div className="enfermedad-empty">
                <MapPin size={48} />
                <h3>No hay lugares registrados</h3>
                <p>Agregá tu veterinaria o parque favorito</p>
            </div>
        );
    }

    return (
        <div className="lugar-grid">
            {lugares.map(l => {
                const cat = LUGAR_CATEGORIAS[l.categoria] ?? LUGAR_CATEGORIAS.otros;
                const Icon = cat.icon;

                return (
                    <div key={l._id} className={`enfermedad-card card-toned tone-${cat.tone}`}>

                        {/* Header */}
                        <div className="enfermedad-card-header">
                            <div className="enfermedad-card-title">
                                <div className="enfermedad-card-icon">
                                    <Icon size={20} />
                                </div>
                                <h3>{l.nombre}</h3>
                            </div>
                            <span className="enfermedad-gravedad-badge tone-badge">{cat.label}</span>
                        </div>

                        <div className="enfermedad-card-body">
                            {(l.direccion || l.telefono) && (
                                <div className="lugar-info-list">
                                    {l.direccion && (
                                        <div className="enfermedad-meta-item">
                                            <div className="enfermedad-meta-icon"><MapPin size={16} /></div>
                                            <div className="enfermedad-meta-text">
                                                <span className="enfermedad-meta-label">Dirección</span>
                                                <p>{l.direccion}</p>
                                            </div>
                                        </div>
                                    )}

                                    {l.telefono && (
                                        <div className="enfermedad-meta-item">
                                            <div className="enfermedad-meta-icon"><Phone size={16} /></div>
                                            <div className="enfermedad-meta-text">
                                                <span className="enfermedad-meta-label">Teléfono</span>
                                                <p>{l.telefono}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {l.notas && (
                                <div className="enfermedad-notes">
                                    <div className="enfermedad-note">
                                        <span className="enfermedad-note-label"><FileText size={14} /> Notas</span>
                                        <p>{l.notas}</p>
                                    </div>
                                </div>
                            )}

                            {l.petIds && l.petIds.length > 0 && (
                                <div className="lugar-pets">
                                    <span className="enfermedad-meds-label"><PawPrint size={14} /> Mascotas</span>
                                    {l.petIds.map(p => (
                                        <span key={p._id} className="pet-pill">
                                            {p.avatarUrl ? (
                                                <img src={p.avatarUrl} alt={p.name} className="pet-pill-avatar" />
                                            ) : (
                                                <span className="pet-pill-avatar">
                                                    {p.type === 'dog' ? <Dog size={12} /> : <Cat size={12} />}
                                                </span>
                                            )}
                                            {p.name}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="enfermedad-card-footer">
                            <button className="enfermedad-btn-action enfermedad-btn-edit" onClick={() => onEdit(l)} type="button">
                                <Pencil size={16} /> Editar
                            </button>

                            {confirmId === l._id ? (
                                <div className="enfermedad-confirm">
                                    <span>¿Eliminar?</span>
                                    <button
                                        className="enfermedad-btn-action enfermedad-btn-danger"
                                        onClick={() => { onDelete(l._id); setConfirmId(null); }}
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
                                <button className="enfermedad-btn-action enfermedad-btn-delete" onClick={() => setConfirmId(l._id)} type="button">
                                    <Trash2 size={16} /> Eliminar
                                </button>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};