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
import '../style/historial.css'



const ITEMS_PER_PAGE = 12;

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

    const showDeleteFiltered = filter !== "total" && historialFiltrado.length > 0;
    const showDeleteSelected = selectedIds.length > 0;

    const registros = confirmModal.count === 1 ? "el registro" : `los ${confirmModal.count} registros`;
    const dialogText = confirmModal.type === "selected"
        ? `¿Seguro que querés eliminar ${registros} ${confirmModal.count === 1 ? "seleccionado" : "seleccionados"}?`
        : `¿Seguro que querés eliminar ${registros} del filtro "${filter}"?`;

    return (
        <>
            <HistorialResumenCards
                resumen={resumen}
                activeFilter={filter}
                onFilterChange={handleFilterChange}
            />

            {/* Barra de herramientas */}
            <div className="hist-toolbar">
                <HistorialForm
                    editingHistorial={editing}
                    onSave={handleSave}
                    onCancel={handleCancelEdit}
                />

                {(showDeleteFiltered || showDeleteSelected) && (
                    <div className="hist-toolbar__danger">
                        {showDeleteFiltered && (
                            <button
                                type="button"
                                className="hist-tool-btn hist-tool-btn--soft"
                                onClick={askDeleteFiltered}
                            >
                                <Trash2 size={15} />
                                Eliminar filtrados
                                <span className="hist-count">{historialFiltrado.length}</span>
                            </button>
                        )}

                        {showDeleteSelected && (
                            <button
                                type="button"
                                className="hist-tool-btn hist-tool-btn--solid"
                                onClick={askDeleteSelected}
                            >
                                <Trash2 size={15} />
                                Eliminar seleccionados
                                <span className="hist-count">{selectedIds.length}</span>
                            </button>
                        )}
                    </div>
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
                <div className="hist-pagination">
                    <PaginationComponent
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        totalItems={historialFiltrado.length}
                        itemsPerPage={ITEMS_PER_PAGE}
                        pageCount={pageCount}
                    />
                </div>
            )}

            {/* Diálogo de confirmación */}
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
                            className="hist-dialog"
                            role="alertdialog"
                            aria-modal="true"
                            aria-labelledby="hist-dialog-title"
                            aria-describedby="hist-dialog-text"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="hist-dialog__icon">
                                <AlertTriangle size={22} />
                            </div>

                            <h3 id="hist-dialog-title" className="hist-dialog__title">
                                Confirmar eliminación
                            </h3>
                            <p id="hist-dialog-text" className="hist-dialog__text">
                                {dialogText}
                                <span className="hist-dialog__note">Esta acción no se puede deshacer.</span>
                            </p>

                            <div className="hist-dialog__actions">
                                <button
                                    type="button"
                                    className="hist-dialog__btn hist-dialog__btn--cancel"
                                    onClick={closeConfirm}
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    className="hist-dialog__btn hist-dialog__btn--danger"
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