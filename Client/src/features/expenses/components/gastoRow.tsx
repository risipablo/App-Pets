import { useState } from "react";
import {
    Pencil, Trash2, Wallet, Dog, Cat, Stethoscope, Pill, ToyBrick, Sparkles,
    Scissors, Ellipsis, CalendarDays, CreditCard
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ClipLoader } from "react-spinners";
import type { GastoRowProps } from "../types/gasto.type";
import "../../../style/itemcard.css";

type Tone = 'green' | 'blue' | 'red' | 'orange' | 'gray';

const CATEGORIAS: Record<string, { label: string; icon: LucideIcon; tone: Tone }> = {
    alimento:     { label: 'Alimento',     icon: Dog,         tone: 'green' },
    veterinaria:  { label: 'Veterinaria',  icon: Stethoscope, tone: 'blue' },
    medicamentos: { label: 'Medicamentos', icon: Pill,        tone: 'red' },
    juguetes:     { label: 'Juguetes',     icon: ToyBrick,    tone: 'orange' },
    higiene:      { label: 'Higiene',      icon: Sparkles,    tone: 'green' },
    peluqueria:   { label: 'Peluquería',   icon: Scissors,    tone: 'orange' },
    otros:        { label: 'Otros',        icon: Ellipsis,    tone: 'gray' },
};

const getCategoria = (cat: string) =>
    CATEGORIAS[cat] ?? { label: cat, icon: Wallet, tone: 'gray' as Tone };

export const GastoRow = ({ gastos, loading, isGlobal, onEdit, onDelete }: GastoRowProps) => {
    const [confirmId, setConfirmId] = useState<string | null>(null);

    if (loading) {
        return <div className="item-loading"><ClipLoader color="#1D9E75" size={36} /><p>Cargando...</p></div>;
    }

    if (!gastos.length) {
        return (
            <div className="item-empty">
                <Wallet size={64} />
                <h3>Sin gastos registrados</h3>
                <p>No hay gastos para esta categoría o período.</p>
            </div>
        );
    }

    return (
        <div className="item-list">
            {gastos.map((g) => {
                const cat = getCategoria(g.categoria);
                const Icon = cat.icon;

                return (
                    <article key={g._id} className={`item-card item-tone-${cat.tone}`}>
                        
                        {/* HEADER */}
                        <div className="item-card__header">
                            <div className="item-card__title-wrap">
                                <div className="item-card__icon">
                                    <Icon size={20} />
                                </div>
                                <h3 className="item-card__title">{g.descripcion}</h3>
                            </div>
                            <span className="item-card__tag">{cat.label}</span>
                        </div>

                        {/* BODY */}
                        <div className="item-card__body">
                            <div className="item-card__meta">
                                {/* Fecha */}
                                <div className="item-card__meta-item">
                                    <div className="item-card__meta-icon">
                                        <CalendarDays size={16} />
                                    </div>
                                    <div className="item-card__meta-text">
                                        <span className="item-card__meta-label">Fecha</span>
                                        <p>{new Date(g.fecha).toLocaleDateString('es-AR')}</p>
                                    </div>
                                </div>

                                {/* Método de Pago */}
                                {g.metodoPago && (
                                    <div className="item-card__meta-item">
                                        <div className="item-card__meta-icon">
                                            <CreditCard size={16} />
                                        </div>
                                        <div className="item-card__meta-text">
                                            <span className="item-card__meta-label">Pago</span>
                                            <p style={{ textTransform: 'capitalize' }}>{g.metodoPago}</p>
                                        </div>
                                    </div>
                                )}

                                {/* Mascota (si es global) */}
                                {isGlobal && typeof g.petId === 'object' && g.petId !== null && (
                                    <div className="item-card__meta-item">
                                        <div className="item-card__meta-icon">
                                            {g.petId.avatarUrl ? (
                                                <img 
                                                    src={g.petId.avatarUrl} 
                                                    alt={g.petId.name} 
                                                    style={{width: '100%', height: '100%', borderRadius: '8px', objectFit: 'cover'}} 
                                                />
                                            ) : (
                                                g.petId.type === 'dog' ? <Dog size={16} /> : <Cat size={16} />
                                            )}
                                        </div>
                                        <div className="item-card__meta-text">
                                            <span className="item-card__meta-label">Mascota</span>
                                            <p>{g.petId.name}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* FOOTER */}
                        <div className="item-card__footer">
                            <div className="item-card__amount">
                                <p className="item-card__value">${g.monto.toLocaleString('es-AR')}</p>
                                <span className="item-card__value-label">Total</span>
                            </div>

                            <div className="item-card__actions-wrap">
                                {confirmId === g._id ? (
                                    <div className="item-card__confirm">
                                        <span>¿Eliminar?</span>
                                        <button 
                                            type="button" 
                                            className="item-card__confirm-yes" 
                                            onClick={() => { onDelete(g._id); setConfirmId(null); }}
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
                                    <>
                                        <button 
                                            type="button" 
                                            className="item-card__btn item-card__btn--edit" 
                                            onClick={() => onEdit(g)}
                                        >
                                            <Pencil size={16} /> Editar
                                        </button>
                                        <button 
                                            type="button" 
                                            className="item-card__btn item-card__btn--delete" 
                                            onClick={() => setConfirmId(g._id)}
                                        >
                                            <Trash2 size={16} /> Eliminar
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </article>
                );
            })}
        </div>
    );
};