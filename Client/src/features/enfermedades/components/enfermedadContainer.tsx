import { useState } from "react";
import { useEnfermedad } from "../hook/useEnfermedad";
import { EnfermedadForm } from "./enfermedadForm";
import { EnfermedadRow } from "./enfermedadRow";
import { EnfermedadResumenCards } from "./enfermedadResume";
import type { IEnfermedad, EnfermedadFormData } from "../types/enfermedades.type";

interface Props {
    petId: string | null;
}

export const EnfermedadContainer = ({ petId }: Props) => {
    const {
        enfermedades, resumen, loading,
        addEnfermedad, editEnfermedad, deleteEnfermedad,
    } = useEnfermedad(petId);

    const [editing, setEditing] = useState<IEnfermedad | null>(null);

    const handleSave = async (formData: EnfermedadFormData) => {
        console.log("Guardando desde container:", { editing, formData }); // DEBUG
        
        if (editing) {
            return await editEnfermedad(editing._id, formData);
        }
        return await addEnfermedad(formData);
    };

    const handleEdit = (e: IEnfermedad) => {
        setEditing(e);
    };

    const handleCancelEdit = () => {
        setEditing(null);
    };

    if (!petId) {
        return <div className="enfermedad-empty"><p>Seleccioná una mascota en el menú para ver sus enfermedades.</p></div>;
    }

    return (
        <>
            <EnfermedadResumenCards resumen={resumen} />

            <div className="enfermedad-toolbar">
                <EnfermedadForm
                    editingEnfermedad={editing}
                    onSave={handleSave}
                    onCancel={handleCancelEdit}
                />
            </div>

            <EnfermedadRow
                enfermedades={enfermedades}
                loading={loading}
                onEdit={handleEdit}
                onDelete={deleteEnfermedad}
            />
        </>
    );
};