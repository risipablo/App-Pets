import { useState } from "react";
import { Pencil, Trash2, Wallet, Dog, Cat } from "lucide-react";
import { ClipLoader } from "react-spinners";
import type { GastoRowProps, IGasto } from "../types/gasto.type";


const getCategoriaLabel = (cat: string) => {
    const map: Record<string, string> = {
        alimento: 'Alimento', veterinaria: 'Veterinaria', medicamentos: 'Medicamentos',
        juguetes: 'Juguetes', higiene: 'Higiene', peluqueria: 'Peluquería', otros: 'Otros'
    };
    return map[cat] || cat;
};

export const GastoRow = ({ gastos, loading, isGlobal, onEdit, onDelete }: GastoRowProps) => {
    const [confirmId, setConfirmId] = useState<string | null>(null);

    if (loading) {
        return <div className="enfermedad-loading"><ClipLoader color="#1D9E75" size={40} /><p>Cargando...</p></div>;
    }

    if (!gastos.length) {
        return (
            <div className="enfermedad-empty">
                <Wallet size={64} />
                <h3>Sin gastos registrados</h3>
                <p>Agregá el primer gasto</p>
            </div>
        );
    }

    const renderPetName = (gasto: IGasto) => {
        if (isGlobal && typeof gasto.petId === 'object' && gasto.petId !== null) {
            return (
                <span className="gasto-pet-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#f3f4f6', padding: '2px 8px', borderRadius: '4px', fontSize: '12px', marginTop: '6px' }}>
                    {gasto.petId.avatarUrl ? (
                        <img src={gasto.petId.avatarUrl} alt={gasto.petId.name} style={{ width: 14, height: 14, borderRadius: '50%', objectFit: 'cover' }} />
                    ) : (
                        gasto.petId.type === 'dog' ? <Dog size={12} /> : <Cat size={12} />
                    )}
                    {gasto.petId.name}
                </span>
            );
        }
        return null;
    };

    return (
        <div className="enfermedad-list">
            {gastos.map((g) => (
                <div key={g._id} className="enfermedad-card">
                    <div className="enfermedad-card-header">
                        <div className="enfermedad-card-title">
                            
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <h3>{g.descripcion}</h3>
                                {renderPetName(g)}
                            </div>
                        </div>
                        <span className="enfermedad-gravedad-badge gravedad-leve" style={{ background: '#e8f5e9', color: '#1D9E75' }}>
                            {getCategoriaLabel(g.categoria)}
                        </span>
                    </div>

                    <div className="enfermedad-card-body">
                        <div className="enfermedad-info-row">
                            <div className="enfermedad-info">
                                <label>Monto</label>
                                <p style={{ fontSize: '16px', fontWeight: 600, color: '#1D9E75' }}>${g.monto.toLocaleString('es-AR')}</p>
                            </div>
                            <div className="enfermedad-info">
                                <label>Fecha</label>
                                <p>{new Date(g.fecha).toLocaleDateString('es-AR')}</p>
                            </div>
                            {g.metodoPago && (
                                <div className="enfermedad-info">
                                    <label>Método</label>
                                    <p style={{ textTransform: 'capitalize' }}>{g.metodoPago}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="enfermedad-card-footer">
                        <button className="enfermedad-btn-action enfermedad-btn-edit" onClick={() => onEdit(g)} type="button">
                            <Pencil size={16} /> Editar
                        </button>

                        {confirmId === g._id ? (
                            <div className="enfermedad-confirm">
                                <span>¿Eliminar?</span>
                                <button className="enfermedad-btn-action enfermedad-btn-danger" onClick={() => { onDelete(g._id); setConfirmId(null); }}>Sí</button>
                                <button className="enfermedad-btn-action enfermedad-btn-cancel" onClick={() => setConfirmId(null)}>No</button>
                            </div>
                        ) : (
                            <button className="enfermedad-btn-action enfermedad-btn-delete" onClick={() => setConfirmId(g._id)} type="button">
                                <Trash2 size={16} /> Eliminar
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};