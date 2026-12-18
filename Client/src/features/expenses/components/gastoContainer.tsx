import { useMemo, useState } from "react";
import { Trash2, AlertTriangle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useGastoContext } from "../context/GastoContext";
import { GastoForm } from "./gastoForm";
import { GastoRow } from "./gastoRow";
import { GastoResumenCards } from "./gastoResume";
import type { IGasto, GastoFormData } from "../types/gasto.type";
import { ScrollTop } from "../../../components/common/toScroll";
import "../style/gasto.css";
import { PaginationComponent } from "../../../components/ui/pagination";

const ITEMS_PER_PAGE = 4;

interface Props {
    isGlobal?: boolean;
}

export const GastoContainer = ({ isGlobal }: Props) => {
    const {
        gastos, resumen, loading,
        addGasto, editGasto, deleteGasto,
        deleteManyGastos, deleteByFilter,
    } = useGastoContext();

    const [editing, setEditing] = useState<IGasto | null>(null);
    const [filter, setFilter] = useState<string>("total");
    const [currentPage, setCurrentPage] = useState(0);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const [confirmModal, setConfirmModal] = useState<{
        type: "selected" | "filter" | null;
        count: number;
    }>({ type: null, count: 0 });

    const handleSave = async (formData: GastoFormData) => {
        if (editing) return await editGasto(editing._id, formData);
        return await addGasto(formData);
    };

    const handleEdit = (g: IGasto) => setEditing(g);
    const handleCancelEdit = () => setEditing(null);

    const handleFilterChange = (key: string) => {
        setFilter(key);
        setCurrentPage(0);
        setSelectedIds([]);
    };

    const gastosFiltrados = useMemo(() => {
        if (filter === "total") return gastos;
        return gastos.filter((g) => g.categoria === filter);
    }, [gastos, filter]);

    const pageCount = Math.ceil(gastosFiltrados.length / ITEMS_PER_PAGE);

    const gastosPaginados = useMemo(() => {
        const start = currentPage * ITEMS_PER_PAGE;
        return gastosFiltrados.slice(start, start + ITEMS_PER_PAGE);
    }, [gastosFiltrados, currentPage]);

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
        if (filter === "total" || gastosFiltrados.length === 0) return;
        setConfirmModal({ type: "filter", count: gastosFiltrados.length });
    };

    const confirmDelete = async () => {
        if (confirmModal.type === "selected") {
            await deleteManyGastos(selectedIds);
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
            <GastoResumenCards
                resumen={resumen}
                activeFilter={filter}
                onFilterChange={handleFilterChange}
            />

            <div className="gasto-toolbar">
                {!isGlobal && (
                    <GastoForm
                        editingGasto={editing}
                        onSave={handleSave}
                        onCancel={handleCancelEdit}
                    />
                )}

                {filter !== "total" && gastosFiltrados.length > 0 && (
                    <button
                        type="button"
                        className="gasto-tool-btn gasto-tool-btn--soft"
                        onClick={askDeleteFiltered}
                    >
                        <Trash2 size={16} />
                        Eliminar filtrados
                        <span className="gasto-count">{gastosFiltrados.length}</span>
                    </button>
                )}

                {selectedIds.length > 0 && (
                    <button
                        type="button"
                        className="gasto-tool-btn gasto-tool-btn--solid"
                        onClick={askDeleteSelected}
                    >
                        <Trash2 size={16} />
                        Eliminar seleccionados
                        <span className="gasto-count">{selectedIds.length}</span>
                    </button>
                )}
            </div>

            <GastoRow
                gastos={gastosPaginados}
                loading={loading}
                isGlobal={isGlobal}
                onEdit={handleEdit}
                onDelete={deleteGasto}
                selectedIds={selectedIds}
                onToggleSelect={toggleSelect}
            />

            {!loading && (
                <div className="gasto-pagination">
                    <PaginationComponent
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        totalItems={gastosFiltrados.length}
                        itemsPerPage={ITEMS_PER_PAGE}
                        pageCount={pageCount}
                    />
                </div>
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
                            className="gasto-dialog"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="gasto-dialog__icon">
                                <AlertTriangle size={24} />
                            </div>
                            <h3 className="gasto-dialog__title">Confirmar eliminación</h3>
                            <p className="gasto-dialog__text">
                                {confirmModal.type === "selected"
                                    ? `¿Seguro que querés eliminar los ${confirmModal.count} gastos seleccionados?`
                                    : `¿Seguro que querés eliminar los ${confirmModal.count} gastos del filtro seleccionado?`}
                                <span className="gasto-dialog__note">Esta acción no se puede deshacer.</span>
                            </p>
                            <div className="gasto-dialog__actions">
                                <button
                                    type="button"
                                    className="gasto-dialog__btn gasto-dialog__btn--cancel"
                                    onClick={closeConfirm}
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    className="gasto-dialog__btn gasto-dialog__btn--danger"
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