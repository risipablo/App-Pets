import { useMemo, useState } from "react";
import { Trash2, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HistorialForm } from "./historialForm";
import { HistorialRow } from "./historialRow";
import { HistorialResumenCards } from "./historialResumen";
import type { IHistorial, HistorialFormData } from "../types/historial.type";
import { useHistorialContext } from "../context/historialContext";
import { ScrollTop } from "../../../components/common/toScroll";
import { PaginationComponent } from "../../../components/ui/pagination";


const ITEMS_PER_PAGE = 4;

export const HistorialContainer = () => {
    const {
        historial, resumen, loading,
        addHistorial, editHistorial, deleteHistorial,
        deleteManyHistorial, deleteByFilter,
    } = useHistorialContext();

    const [editing, setEditing] = useState<IHistorial | null>(null);
    const [filter, setFilter] = useState<string>("total");
    const [currentPage, setCurrentPage] = useState(0);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const [confirmModal, setConfirmModal] = useState<{
        type: "selected" | "filter" | null;
        count: number;
    }>({ type: null, count: 0 });

    const handleSave = async (formData: HistorialFormData) => {
        if (editing) return await editHistorial(editing._id, formData);
        return await addHistorial(formData);
    };

    const handleEdit = (h: IHistorial) => setEditing(h);
    const handleCancelEdit = () => setEditing(null);

    const handleFilterChange = (key: string) => {
        setFilter(key);
        setCurrentPage(0);
        setSelectedIds([]);
    };

    const historialFiltrado = useMemo(() => {
        if (filter === "total") return historial;
        return historial.filter((h) => h.tipo === filter);
    }, [historial, filter]);

    const pageCount = Math.ceil(historialFiltrado.length / ITEMS_PER_PAGE);

    const historialPaginado = useMemo(() => {
        const start = currentPage * ITEMS_PER_PAGE;
        return historialFiltrado.slice(start, start + ITEMS_PER_PAGE);
    }, [historialFiltrado, currentPage]);

    const toggleSelect = (id: string) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    const askDeleteSelected = () => {
        if (selectedIds.length === 0) return;
        setConfirmModal({ type: "selected", count: selectedIds.length });
    };

    const askDeleteFiltered = () => {
        if (filter === "total" || historialFiltrado.length === 0) return;
        setConfirmModal({ type: "filter", count: historialFiltrado.length });
    };

    const confirmDelete = async () => {
        if (confirmModal.type === "selected") {
            await deleteManyHistorial(selectedIds);
            setSelectedIds([]);
        } else if (confirmModal.type === "filter") {
            await deleteByFilter(filter);
            setSelectedIds([]);
            setCurrentPage(0);
        }
        setConfirmModal({ type: null, count: 0 });
    };

    const closeConfirm = () => setConfirmModal({ type: null, count: 0 });

    return (
        <>
            <HistorialResumenCards
                resumen={resumen}
                activeFilter={filter}
                onFilterChange={handleFilterChange}
            />

            <div className="enfermedad-toolbar" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <HistorialForm
                    editingHistorial={editing}
                    onSave={handleSave}
                    onCancel={handleCancelEdit}
                />

                {filter !== "total" && historialFiltrado.length > 0 && (
                    <button
                        type="button"
                        className="enfermedad-btn-action enfermedad-btn-delete"
                        onClick={askDeleteFiltered}
                    >
                        <Trash2 size={16} /> Eliminar filtrados ({historialFiltrado.length})
                    </button>
                )}

                {selectedIds.length > 0 && (
                    <button
                        type="button"
                        className="enfermedad-btn-action enfermedad-btn-danger"
                        onClick={askDeleteSelected}
                    >
                        <Trash2 size={16} /> Eliminar seleccionados ({selectedIds.length})
                    </button>
                )}
            </div>

            <HistorialRow
                historial={historialPaginado}
                loading={loading}
                onEdit={handleEdit}
                onDelete={deleteHistorial}
                selectedIds={selectedIds}
                onToggleSelect={toggleSelect}
            />

            {!loading && (
                <PaginationComponent
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    totalItems={historialFiltrado.length}
                    itemsPerPage={ITEMS_PER_PAGE}
                    pageCount={pageCount}
                />
            )}

            <AnimatePresence>
                {confirmModal.type && (
                    <motion.div
                        className="enfermedad-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeConfirm}
                    >
                        <motion.div
                            className="enfermedad-modal-content"
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.85, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            style={{ maxWidth: 420 }}
                        >
                            <div className="enfermedad-modal-header">
                                <div className="enfermedad-modal-icon" style={{ background: "#fee2e2", color: "#dc2626" }}>
                                    <AlertTriangle size={22} />
                                </div>
                                <div>
                                    <h3>Confirmar eliminación</h3>
                                    <h5>Esta acción no se puede deshacer</h5>
                                </div>
                            </div>

                            <div className="enfermedad-modal-body">
                                <p style={{ margin: 0, fontSize: 14, color: "#374151" }}>
                                    {confirmModal.type === "selected"
                                        ? `¿Seguro que querés eliminar los ${confirmModal.count} registros seleccionados?`
                                        : `¿Seguro que querés eliminar los ${confirmModal.count} registros del filtro "${filter}"?`}
                                </p>
                            </div>

                            <div className="enfermedad-modal-actions" style={{ padding: "0 20px 20px" }}>
                                <button
                                    type="button"
                                    className="enfermedad-btn enfermedad-btn-secondary"
                                    onClick={closeConfirm}
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    className="enfermedad-btn enfermedad-btn-primary"
                                    style={{ background: "#dc2626" }}
                                    onClick={confirmDelete}
                                >
                                    Sí, eliminar
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <ScrollTop />
        </>
    );
};