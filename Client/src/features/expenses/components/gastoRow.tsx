import { useState } from "react";
import {
    Pencil, Trash2, Wallet, Dog, Cat, Stethoscope, Pill, ToyBrick, Sparkles,
    Scissors, Ellipsis, CalendarDays, CreditCard
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ClipLoader } from "react-spinners";
import type { GastoRowProps, IGasto } from "../types/gasto.type";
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
                <Wallet size={40} />
                <h3>Sin gastos registrados</h3>
                <p>No hay gastos para esta categoría o período.</p>
            </div>
        );
    }

    const renderPet = (gasto: IGasto) => {
        if (!isGlobal || typeof gasto.petId !== 'object' || gasto.petId === null) return null;
        const pet = gasto.petId;

        return (
            <span className="item-card__pet">
                {pet.avatarUrl ? (
                    <img src={pet.avatarUrl} alt={pet.name} className="item-card__pet-avatar" />
                ) : (
                    <span className="item-card__pet-avatar">
                        {pet.type === 'dog' ? <Dog size={10} /> : <Cat size={10} />}
                    </span>
                )}
                {pet.name}
            </span>
        );
    };

    return (
        <div className="item-list">
            {gastos.map((g) => {
                const cat = getCategoria(g.categoria);
                const Icon = cat.icon;

                return (
                    <article key={g._id} className={`item-card item-tone-${cat.tone}`}>
                        <div className="item-card__icon">
                            <Icon size={20} />
                        </div>

                        <div className="item-card__body">
                            <div className="item-card__head">
                                <h3 className="item-card__title">{g.descripcion}</h3>
                                <span className="item-card__tag">{cat.label}</span>
                            </div>

                            <div className="item-card__meta">
                                <span className="item-card__chip">
                                    <CalendarDays size={13} />
                                    {new Date(g.fecha).toLocaleDateString('es-AR')}
                                </span>

                                {g.metodoPago && (
                                    <span className="item-card__chip item-card__chip--cap">
                                        <CreditCard size={13} />
                                        {g.metodoPago}
                                    </span>
                                )}

                                {renderPet(g)}
                            </div>
                        </div>

                        <div className="item-card__side">
                            <div className="item-card__amount">
                                <p className="item-card__value">${g.monto.toLocaleString('es-AR')}</p>
                            </div>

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
                                <div className="item-card__actions">
                                    <button
                                        type="button"
                                        className="item-card__btn item-card__btn--edit"
                                        onClick={() => onEdit(g)}
                                        title="Editar"
                                        aria-label="Editar"
                                    >
                                        <Pencil size={15} />
                                    </button>
                                    <button
                                        type="button"
                                        className="item-card__btn item-card__btn--delete"
                                        onClick={() => setConfirmId(g._id)}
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
            })}
        </div>
    );
};