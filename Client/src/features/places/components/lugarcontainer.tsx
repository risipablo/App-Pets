import { useState } from "react";
import { useLugar } from "../hook/useLugar";
import { LugarForm } from "./lugarForm";
import { LugarRow } from "./lugarRow";
import type { ILugar, LugarFormData, LugarCategoria } from "../types/lugar.type";


const CATEGORIAS: LugarCategoria[] = ['veterinaria', 'parque', 'petshop', 'peluqueria', 'otros'];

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

    if (loading) return <p>Cargando...</p>;

    return (
        <>
            <div className="enfermedad-toolbar" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <LugarForm 
                    editingLugar={editing} 
                    onSave={handleSave} 
                    onCancel={handleCancel} 
                />

                {/* Filtros de Categoría */}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                        onClick={() => setFiltroCat('todos')}
                        style={{
                            padding: '6px 12px', borderRadius: 20, border: '1px solid #ddd', cursor: 'pointer',
                            background: filtroCat === 'todos' ? '#1D9E75' : '#fff',
                            color: filtroCat === 'todos' ? '#fff' : '#333'
                        }}
                    >
                        Todos
                    </button>
                    {CATEGORIAS.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFiltroCat(cat)}
                            style={{
                                padding: '6px 12px', borderRadius: 20, border: '1px solid #ddd', cursor: 'pointer',
                                background: filtroCat === cat ? '#1D9E75' : '#fff',
                                color: filtroCat === cat ? '#fff' : '#333',
                                textTransform: 'capitalize'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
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