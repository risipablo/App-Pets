import { useState } from "react";
import { useEnfermedad } from "../hook/useEnfermedad";
import { EnfermedadForm } from "./enfermedadForm";
import { EnfermedadRow } from "./enfermedadRow";
import type { EnfermedadFormData, IEnfermedad } from "../types/enfermedades.type";
import { EnfermedadResumenCards } from "./enfermedadResume";
import '../style/enfermedad.css'


interface Props {
    petId: string | null;
}

export const EnfermedadContainer = ({ petId }: Props) => {
    const {
        enfermedades, resumen, loading,
        addEnfermedad, editEnfermedad, deleteEnfermedad,
    } = useEnfermedad(petId);

    const [editing, setEditing] = useState<IEnfermedad | null>(null);
    
    
    const [filter, setFilter] = useState<string>('total');

    const handleSave = async (formData: EnfermedadFormData) => {
        if (editing) {
            return await editEnfermedad(editing._id, formData);
        }
        return await addEnfermedad(formData);
    };

    const handleEdit = (e: IEnfermedad) => setEditing(e);
    const handleCancelEdit = () => setEditing(null);

    
    const enfermedadesFiltradas = filter === 'total' 
        ? enfermedades 
        : enfermedades.filter(e => e.estado === filter);

    if (!petId) {
        return <div className="enfermedad-empty"><p>Seleccioná una mascota en el menú para ver sus enfermedades.</p></div>;
    }

    return (
        <>
            <EnfermedadResumenCards 
                resumen={resumen} 
                activeFilter={filter} 
                onFilterChange={setFilter} 
            />

            <div className="enfermedad-toolbar">
                <EnfermedadForm
                    editingEnfermedad={editing}
                    onSave={handleSave}
                    onCancel={handleCancelEdit}
                />
            </div>

            <EnfermedadRow
                enfermedades={enfermedadesFiltradas} // ⚠️ Le pasamos la lista filtrada
                loading={loading}
                onEdit={handleEdit}
                onDelete={deleteEnfermedad}
            />
        </>
    );
};