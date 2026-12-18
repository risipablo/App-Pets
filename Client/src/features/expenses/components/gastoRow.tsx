import { useState } from "react";
import {
    Pencil, Trash2, Wallet, Dog, Cat, Stethoscope, Pill, ToyBrick, Sparkles,
    Scissors, Ellipsis, CalendarDays, CreditCard, Eye, X, DollarSign, FileText,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ClipLoader } from "react-spinners";
import { AnimatePresence, motion } from "framer-motion";
import type { GastoRowProps, IGasto } from "../types/gasto.type";
import "../style/gasto.css";

interface Props extends GastoRowProps {
    selectedIds: string[];
    onToggleSelect: (id: string) => void;
}

type Tone = "green" | "blue" | "red" | "orange" | "gray";

const CATEGORIAS: Record<string, { label: string; icon: LucideIcon; tone: Tone }> = {
    alimento:     { label: "Alimento",     icon: Dog,         tone: "green" },
    veterinaria:  { label: "Veterinaria",  icon: Stethoscope, tone: "blue" },
    medicamentos: { label: "Medicamentos", icon: Pill,        tone: "red" },
    juguetes:     { label: "Juguetes",     icon: ToyBrick,    tone: "orange" },
    higiene:      { label: "Higiene",      icon: Sparkles,    tone: "green" },
    peluqueria:   { label: "Peluquería",   icon: Scissors,    tone: "orange" },
    otros:        { label: "Otros",        icon: Ellipsis,    tone: "gray" },
};

const getCategoria = (cat: string) =>
    CATEGORIAS[cat] ?? { label: cat, icon: Wallet, tone: "gray" as Tone };

export const GastoRow = ({
    gastos, loading, isGlobal, onEdit, onDelete, selectedIds, onToggleSelect,
}: Props) => {
    const [confirmId, setConfirmId] = useState<string | null>(null);
    const [viewing, setViewing] = useState<IGasto | null>(null);

    if (loading) {
        return (
            <div className="gasto-loading">
                <ClipLoader color="#1D9E75" size={36} />
                <p>Cargando...</p>
            </div>
        );
    }

    if (!gastos.length) {
        return (
            <div className="gasto-empty">
                <Wallet size={48} />
                <h3>Sin gastos registrados</h3>
                <p>No hay gastos para esta categoría o período.</p>
            </div>
        );
    }

    const viewingCat = viewing ? getCategoria(viewing.categoria) : null;

    return (
        <>
            <div className="gasto-grid">
                {gastos.map((g) => {
                    const cat = getCategoria(g.categoria);
                    const Icon = cat.icon;
                    const isSelected = selectedIds.includes(g._id);
                    const confirming = confirmId === g._id;

                    return (
                        <article
                            key={g._id}
                            className={`gasto-card gasto-tone-${cat.tone} ${
                                isSelected ? "gasto-card--selected" : ""
                            }`}
                        >
                            <div className="gasto-card__head">
                                <input
                                    type="checkbox"
                                    className="gasto-check"
                                    checked={isSelected}
                                    onChange={() => onToggleSelect(g._id)}
                                    aria-label={`Seleccionar ${g.descripcion}`}
                                />
                                <span className="gasto-card__icon">
                                    <Icon size={16} />
                                </span>
                                <h3 className="gasto-card__title" title={g.descripcion}>
                                    {g.descripcion}
                                </h3>
                                <span className="gasto-card__tag">{cat.label}</span>
                            </div>

                            <div className="gasto-card__meta">
                                <span className="gasto-chip">
                                    <CalendarDays size={13} />
                                    {new Date(g.fecha).toLocaleDateString("es-AR")}
                                </span>

                                {g.metodoPago && (
                                    <span className="gasto-chip" style={{ textTransform: "capitalize" }}>
                                        <CreditCard size={13} />
                                        {g.metodoPago}
                                    </span>
                                )}

                                {isGlobal && typeof g.petId === "object" && g.petId !== null && (
                                    <span className="gasto-chip gasto-chip--pet">
                                        {g.petId.avatarUrl ? (
                                            <img
                                                src={g.petId.avatarUrl}
                                                alt={g.petId.name}
                                                className="gasto-chip__avatar"
                                            />
                                        ) : g.petId.type === "dog" ? (
                                            <Dog size={12} />
                                        ) : (
                                            <Cat size={12} />
                                        )}
                                        {g.petId.name}
                                    </span>
                                )}
                            </div>

                            <div className="gasto-card__footer">
                                <div className="gasto-card__amount">
                                      <span className="gasto-card__price-label">Total</span>
                                      
                                    <span className="gasto-card__price">
                                        ${g.monto.toLocaleString("es-AR")}
                                    </span>
                                  
                                </div>

                                <div className={`gasto-actions ${confirming ? "is-confirming" : ""}`}>
                                    {confirming ? (
                                        <div className="gasto-confirm">
                                            <span>¿Eliminar?</span>
                                            <button
                                                type="button"
                                                className="gasto-confirm-yes"
                                                onClick={() => { onDelete(g._id); setConfirmId(null); }}
                                            >
                                                Sí
                                            </button>
                                            <button
                                                type="button"
                                                className="gasto-confirm-no"
                                                onClick={() => setConfirmId(null)}
                                            >
                                                No
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <button
                                                type="button"
                                                className="gasto-btn gasto-btn--view"
                                                onClick={() => setViewing(g)}
                                                title="Ver detalle"
                                                aria-label="Ver detalle"
                                            >
                                                <Eye size={16} />
                                            </button>
                                            <button
                                                type="button"
                                                className="gasto-btn gasto-btn--edit"
                                                onClick={() => onEdit(g)}
                                                title="Editar"
                                                aria-label="Editar"
                                            >
                                                <Pencil size={16} />
                                            </button>
                                            <button
                                                type="button"
                                                className="gasto-btn gasto-btn--delete"
                                                onClick={() => setConfirmId(g._id)}
                                                title="Eliminar"
                                                aria-label="Eliminar"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            <AnimatePresence>
                {viewing && viewingCat && (
                    <motion.div
                        className="enfermedad-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setViewing(null)}
                    >
                        <motion.div
                            className={`enfermedad-modal-content gasto-tone-${viewingCat.tone}`}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="enfermedad-modal-header">
                                <div className="enfermedad-modal-icon gasto-modal-icon">
                                    <viewingCat.icon size={22} />
                                </div>
                                <div>
                                    <h3>{viewing.descripcion}</h3>
                                    <h5>
                                        {viewingCat.label} •{" "}
                                        {new Date(viewing.fecha).toLocaleDateString("es-AR")}
                                    </h5>
                                </div>
                                <button
                                    type="button"
                                    className="enfermedad-modal-close"
                                    onClick={() => setViewing(null)}
                                    aria-label="Cerrar"
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            <div className="enfermedad-modal-body">
                                <dl className="gasto-detail">
                                    <div className="gasto-detail__row">
                                        <dt><DollarSign size={14} /> Monto</dt>
                                        <dd style={{ color: "var(--g-accent)", fontWeight: 700, fontSize: 18 }}>
                                            ${viewing.monto.toLocaleString("es-AR")}
                                        </dd>
                                    </div>

                                    <div className="gasto-detail__row">
                                        <dt><CalendarDays size={14} /> Fecha</dt>
                                        <dd>{new Date(viewing.fecha).toLocaleDateString("es-AR")}</dd>
                                    </div>

                                    <div className="gasto-detail__row">
                                        <dt><CreditCard size={14} /> Método de pago</dt>
                                        <dd style={{ textTransform: "capitalize" }}>
                                            {viewing.metodoPago || "efectivo"}
                                        </dd>
                                    </div>

                                    {isGlobal &&
                                        typeof viewing.petId === "object" &&
                                        viewing.petId !== null && (
                                            <div className="gasto-detail__row">
                                                <dt><Dog size={14} /> Mascota</dt>
                                                <dd>{viewing.petId.name}</dd>
                                            </div>
                                        )}
                                </dl>

                                <div className="gasto-detail__desc">
                                    <span className="gasto-detail__label">
                                        <FileText size={14} /> Descripción
                                    </span>
                                    <p>{viewing.descripcion}</p>
                                </div>
                            </div>

                            <div className="gasto-modal-footer">
                                <button
                                    type="button"
                                    className="enfermedad-btn enfermedad-btn-secondary"
                                    onClick={() => setViewing(null)}
                                >
                                    Cerrar
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};