import type { PetFormProps } from "../types/pet.type";
import { Plus, X, Camera } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import "../../../style/formPet.css";

interface FormPetsProps extends PetFormProps {
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
}

export const FormPets = ({
    formData, onChange, onSubmit, editingPet, onCancelEdit,
    isOpen, onOpen, onClose,
}: FormPetsProps) => {

    const handleClean = () => {
        onChange('name', '');
        onChange('type', '');
        onChange('breed', '');
        onChange('age', 0);
        onChange('sex', '');
        onChange('castrated', '');
        onChange('birthDate', '');
        onChange('weight', 0);
    };

    const handleClose = () => {
        onClose();
        handleClean();
        if (onCancelEdit) onCancelEdit();
    };

    const handleSubmit = () => {
        onSubmit();
        handleClose();
    };

    return (
        <>
            <button className="btn-add-pet" onClick={onOpen}>
                <Plus size={18} />
                <span>Nueva Mascota</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="pet-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={handleClose}
                    >
                        <motion.div
                            className="pet-modal-content"
                            initial={{ scale: 0.7, opacity: 0, rotateX: 90 }}
                            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                            exit={{ scale: 0.7, opacity: 0, rotateX: 90 }}
                            transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="pet-modal-header">
                                <div className="pet-modal-header-icon">
                                    <span className="pet-modal-header-emoji">🐾</span>
                                </div>
                                <div>
                                    <h3>{editingPet ? 'Editar mascota' : 'Agregar mascota'}</h3>
                                    <h5>Completá los datos de tu mascota</h5>
                                </div>
                                <button className="pet-modal-close" onClick={handleClose}>
                                    <X size={22} />
                                </button>
                            </div>

                            <div className="pet-modal-body">

                                <div className="pet-avatar-upload">
                                    <div className="pet-avatar-circle">
                                        <Camera size={22} />
                                        <span>Subir foto</span>
                                    </div>
                                </div>

                                <div className="pet-form-group">
                                    <label className="pet-section-title">Tipo de mascota</label>
                                    <div className="pet-type-row">
                                        <select
                                            name="type"
                                            value={formData.type}
                                            onChange={(e) => onChange(e.target.name, e.target.value)}
                                        >
                                            <option value="">Seleccionar</option>
                                            <option value="dog">Perro</option>
                                            <option value="cat">Gato</option>
                                            <option value="bird">Loro</option>
                                            <option value="other">Otro</option>
                                        </select>
                                    </div>
                                </div>

                                <p className="pet-section-title">Datos básicos</p>
                                <div className="pet-form-grid">

                                    <div className="pet-form-group">
                                        <label>Nombre</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="pet-input"
                                            placeholder="Ej: Max"
                                            value={formData.name}
                                            onChange={(e) => onChange(e.target.name, e.target.value)}
                                        />
                                    </div>

                                    <div className="pet-form-group">
                                        <label>Raza</label>
                                        <input
                                            type="text"
                                            name="breed"
                                            className="pet-input"
                                            placeholder="Ej: Labrador, Mestizo"
                                            value={formData.breed}
                                            onChange={(e) => onChange(e.target.name, e.target.value)}
                                        />
                                    </div>

                                    <div className="pet-form-group">
                                        <label>Edad</label>
                                        <input
                                            type="number"
                                            name="age"
                                            className="pet-input"
                                            placeholder="Edad Aproximada"
                                            value={formData.age}
                                            onChange={(e) => onChange(e.target.name, Number(e.target.value))}
                                        />
                                        <small className="pet-input-hint">Estimada si no la sabés</small>
                                    </div>
                                </div>

                                <div className="pet-form-group">
                                    <label className="pet-section-title">Sexo</label>
                                    <div className="pet-toggle-row">
                                        <button
                                            className={`pet-toggle-btn ${formData.sex === 'male' ? 'pet-toggle-btn--active' : ''}`}
                                            onClick={() => onChange('sex', 'male')}
                                            type="button"
                                        >
                                            Macho
                                        </button>
                                        <button
                                            className={`pet-toggle-btn ${formData.sex === 'female' ? 'pet-toggle-btn--active' : ''}`}
                                            onClick={() => onChange('sex', 'female')}
                                            type="button"
                                        >
                                            Hembra
                                        </button>
                                    </div>
                                </div>

                                <div className="pet-form-group">
                                    <label className="pet-section-title">¿Está castrado/a?</label>
                                    <div className="pet-toggle-row">
                                        <button
                                            className={`pet-toggle-btn ${formData.castrated === 'true' ? 'pet-toggle-btn--active' : ''}`}
                                            onClick={() => onChange('castrated', 'true')}
                                            type="button"
                                        >
                                            Sí
                                        </button>
                                        <button
                                            className={`pet-toggle-btn ${formData.castrated === 'false' ? 'pet-toggle-btn--active' : ''}`}
                                            onClick={() => onChange('castrated', 'false')}
                                            type="button"
                                        >
                                            No
                                        </button>
                                        <button
                                            className={`pet-toggle-btn ${formData.castrated === 'unknown' ? 'pet-toggle-btn--active' : ''}`}
                                            onClick={() => onChange('castrated', 'unknown')}
                                            type="button"
                                        >
                                            Desconozco
                                        </button>
                                    </div>
                                </div>

                                <p className="pet-section-title">Datos opcionales</p>
                                <div className="pet-form-grid">
                                    <div className="pet-form-group">
                                        <label>Fecha de nacimiento</label>
                                        <input
                                            type="date"
                                            name="birthDate"
                                            className="pet-input"
                                            value={formData.birthDate || ''}
                                            onChange={(e) => onChange(e.target.name, e.target.value)}
                                        />
                                        <small className="pet-input-hint">Estimada si no la sabés</small>
                                    </div>
                                    <div className="pet-form-group">
                                        <label>Peso (kg)</label>
                                        <input
                                            type="number"
                                            name="weight"
                                            className="pet-input"
                                            placeholder="Ej: 12"
                                            value={formData.weight || ''}
                                            onChange={(e) => onChange(e.target.name, Number(e.target.value))}
                                        />
                                        <small className="pet-input-hint">Estimado si no lo sabés</small>
                                    </div>
                                </div>

                                <div className="pet-modal-actions">
                                    <button
                                        className="pet-btn pet-btn-primary"
                                        disabled={!formData.name || !formData.type || !formData.sex || !formData.castrated}
                                        onClick={handleSubmit}
                                        type="button"
                                    >
                                        <Plus size={18} />
                                        {editingPet ? 'Guardar cambios' : 'Guardar mascota'}
                                    </button>
                                    <button
                                        className="pet-btn pet-btn-secondary"
                                        onClick={handleClose}
                                        type="button"
                                    >
                                        <X size={18} />
                                        Cancelar
                                    </button>
                                </div>

                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};