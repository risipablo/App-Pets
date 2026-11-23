import { useState } from "react";

import { HistorialForm } from "./historialForm";
import { HistorialRow } from "./historialRow";
import { HistorialResumenCards } from "./historialResumen";
import type { IHistorial, HistorialFormData } from "../types/historial.type";
import { useHistorialContext } from "../context/historialContext";

export const HistorialContainer = () => {
    const {
        historial, resumen, loading,
        addHistorial, editHistorial, deleteHistorial,
    } = useHistorialContext();

    const [editing, setEditing] = useState<IHistorial | null>(null);

    const handleSave = async (formData: HistorialFormData) => {
        if (editing) {
            return await editHistorial(editing._id, formData);
        }
        return await addHistorial(formData);
    };

    const handleEdit = (h: IHistorial) => setEditing(h);
    const handleCancelEdit = () => setEditing(null);

    return (
        <>
            <HistorialResumenCards resumen={resumen} />

            <div className="enfermedad-toolbar">
                <HistorialForm
                    editingHistorial={editing}
                    onSave={handleSave}
                    onCancel={handleCancelEdit}
                />
            </div>

            <HistorialRow
                historial={historial}
                loading={loading}
                onEdit={handleEdit}
                onDelete={deleteHistorial}
            />
        </>
    );
};