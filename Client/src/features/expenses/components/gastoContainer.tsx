import { useState } from "react";
import { useGastoContext } from "../context/GastoContext";
import { GastoForm } from "./gastoForm";
import { GastoRow } from "./gastoRow";
import type { IGasto, GastoFormData } from "../types/gasto.type";
import { GastoResumenCards } from "./gastoResume";

interface Props {
    isGlobal?: boolean;
}

export const GastoContainer = ({ isGlobal }: Props) => {
    const {
        gastos, resumen, loading,
        addGasto, editGasto, deleteGasto,
    } = useGastoContext();

    const [editing, setEditing] = useState<IGasto | null>(null);

    const handleSave = async (formData: GastoFormData) => {
        if (editing) {
            return await editGasto(editing._id, formData);
        }
        return await addGasto(formData);
    };

    const handleEdit = (g: IGasto) => setEditing(g);
    const handleCancelEdit = () => setEditing(null);

    return (
        <>
            <GastoResumenCards resumen={resumen} />

            {!isGlobal && (
                <div className="enfermedad-toolbar">
                    <GastoForm
                        editingGasto={editing}
                        onSave={handleSave}
                        onCancel={handleCancelEdit}
                    />
                </div>
            )}

            <GastoRow
                gastos={gastos}
                loading={loading}
                isGlobal={isGlobal}
                onEdit={handleEdit}
                onDelete={deleteGasto}
            />
        </>
    );
};