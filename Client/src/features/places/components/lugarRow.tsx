import { MapPin, Trash2, Pencil, Dog, Cat } from "lucide-react";
import type { ILugar } from "../types/lugar.type";

interface Props {
    lugares: ILugar[];
    onEdit: (lugar: ILugar) => void;
    onDelete: (id: string) => void;
}

export const LugarRow = ({ lugares, onEdit, onDelete }: Props) => {
    if (lugares.length === 0) {
        return (
            <div className="enfermedad-empty">
                <MapPin size={48} />
                <h3>No hay lugares registrados</h3>
                <p>Agrega tu veterinaria o parque favorito</p>
            </div>
        );
    }

    return (
        <div className="dash-pets-grid">
            {lugares.map(l => (
                <div key={l._id} className="enfermedad-card">
                    <div className="enfermedad-card-header">
                        <div className="enfermedad-card-title">
                            <MapPin size={20} />
                            <h3>{l.nombre}</h3>
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                            <button onClick={() => onEdit(l)} className="enfermedad-btn-action enfermedad-btn-edit"><Pencil size={14}/></button>
                            <button onClick={() => onDelete(l._id)} className="enfermedad-btn-action enfermedad-btn-delete"><Trash2 size={14}/></button>
                        </div>
                    </div>
                    <div className="enfermedad-card-body">
                        <p style={{ margin: '0 0 8px', fontSize: 13, color: '#1D9E75', fontWeight: 600, textTransform: 'capitalize' }}>{l.categoria}</p>
                        {l.direccion && <p style={{ margin: '0 0 4px', fontSize: 13 }}>📍 {l.direccion}</p>}
                        {l.telefono && <p style={{ margin: '0 0 8px', fontSize: 13 }}>📞 {l.telefono}</p>}
                        {l.notas && <p style={{ margin: '0 0 8px', fontSize: 13, color: '#6b7280', fontStyle: 'italic' }}>"{l.notas}"</p>}
                        
                        {l.petIds && l.petIds.length > 0 && (
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
                                {l.petIds.map(p => (
                                    <span key={p._id} style={{ background: '#f3f4f6', padding: '2px 8px', borderRadius: 12, fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
                                        {p.avatarUrl ? <img src={p.avatarUrl} style={{ width: 14, height: 14, borderRadius: '50%', objectFit: 'cover' }} /> : (p.type === 'dog' ? <Dog size={10} /> : <Cat size={10} />)}
                                        {p.name}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};