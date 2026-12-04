import { useRef, useState } from "react";
import { useEventoContext } from "../context/EventoContext";
import { EventoForm } from "./eventoForm";
import { EventoCalendario } from "./eventoCalendario";
import type { IEvento, EventoFormData, EventoCategoria } from "../types/evento.type";

interface Props { isGlobal?: boolean; }

export const EventoContainer = ({ isGlobal }: Props) => {
    const { addEvento, editEvento, deleteEvento } = useEventoContext();

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editing, setEditing] = useState<IEvento | null>(null);
    const [filtro, setFiltro] = useState<EventoCategoria | ''>('');
    const [fechaSeleccionada, setFechaSeleccionada] = useState<string | null>(null);

    
    const lastEventClickRef = useRef(0);

    const closeForm = () => {
        setIsFormOpen(false);
        setEditing(null);
        setFechaSeleccionada(null);
    };

    const openNew = () => {
        setEditing(null);
        setFechaSeleccionada(null);
        setIsFormOpen(true);
    };

    const handleEdit = (evento: IEvento) => {
        lastEventClickRef.current = Date.now();
        setEditing(evento);
        setFechaSeleccionada(null);
        setIsFormOpen(true);
    };

    const handleDateClick = (dateStr: string) => {
        if (isGlobal) return; // en modo global no se crean eventos (no hay una mascota elegida)
        if (Date.now() - lastEventClickRef.current < 500) return;
        setEditing(null);
        setFechaSeleccionada(dateStr);
        setIsFormOpen(true);
    };

    const handleSave = async (d: EventoFormData) => {
        const ok = editing ? await editEvento(editing._id, d) : await addEvento(d);
        if (ok) closeForm();
        return ok;
    };

    const handleDelete = async (id: string) => {
        const ok: unknown = await deleteEvento(id);
        if (ok !== false) closeForm();
    };

    return (
        <>
            {!isGlobal && (
                <div className="enfermedad-toolbar">
                    <EventoForm
                        isOpen={isFormOpen}
                        editingEvento={editing}
                        fechaSeleccionada={fechaSeleccionada}
                        onOpen={openNew}
                        onClose={closeForm}
                        onSave={handleSave}
                        onDelete={handleDelete}
                    />
                </div>
            )}

            
            {isGlobal && (
                <EventoForm
                    isOpen={isFormOpen}
                    editingEvento={editing}
                    fechaSeleccionada={null}
                    showTrigger={false}
                    onOpen={openNew}
                    onClose={closeForm}
                    onSave={handleSave}
                    onDelete={handleDelete}
                />
            )}

            <EventoCalendario
                filtroCategoria={filtro}
                onFiltroChange={setFiltro}
                onEditEvento={handleEdit}
                onDateClick={handleDateClick}
                dateClickable={!isGlobal}
            />
        </>
    );
};