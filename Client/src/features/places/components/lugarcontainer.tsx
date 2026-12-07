import { useState } from "react";
import { ClipLoader } from "react-spinners";
import { useLugar } from "../hook/useLugar";
import { LugarForm } from "./lugarForm";
import { LugarRow } from "./lugarRow";
import type { ILugar, LugarFormData, LugarCategoria } from "../types/lugar.type";
import { LUGAR_CATEGORIAS, LUGAR_CATEGORIAS_LISTA } from "./lugarConstants";

export const LugarContainer = () => {
    const { lugares, loading, addLugar, editLugar, deleteLugar } = useLugar();
    const [editing, setEditing] = useState<ILugar | null>(null);
    const [filtroCat, setFiltroCat] = useState<LugarCategoria | 'todos'>('todos');

    const handleSave = async (data: LugarFormData) => {
        if (editing) {
            return await editLugar(editing._id, data);
        }
        return await addLugar(data);
    };

    const handleCancel = () => setEditing(null);

    const lugaresFiltrados = filtroCat === 'todos'
        ? lugares
        : lugares.filter(l => l.categoria === filtroCat);

    if (loading) {
        return <div className="enfermedad-loading"><ClipLoader color="#1D9E75" size={40} /><p>Cargando...</p></div>;
    }

    return (
        <>
            <div className="enfermedad-toolbar lugar-toolbar">
                <LugarForm
                    editingLugar={editing}
                    onSave={handleSave}
                    onCancel={handleCancel}
                />

                {/* Filtros de categoría */}
                <div className="chip-row" role="group" aria-label="Filtrar por categoría">
                    <button
                        type="button"
                        className={`chip-filter ${filtroCat === 'todos' ? 'is-active' : ''}`}
                        onClick={() => setFiltroCat('todos')}
                    >
                        Todos
                    </button>

                    {LUGAR_CATEGORIAS_LISTA.map(cat => {
                        const { label, tone } = LUGAR_CATEGORIAS[cat];
                        return (
                            <button
                                key={cat}
                                type="button"
                                className={`chip-filter tone-${tone} ${filtroCat === cat ? 'is-active' : ''}`}
                                onClick={() => setFiltroCat(cat)}
                            >
                                <span className="chip-dot" />
                                {label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <LugarRow
                lugares={lugaresFiltrados}
                onEdit={setEditing}
                onDelete={deleteLugar}
            />
        </>
    );
};