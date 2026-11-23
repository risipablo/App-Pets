import { useEffect, useRef, useState } from "react";
import { Cat, Dog, PencilLine, Trash2, Pencil, Camera, X } from "lucide-react";
import { ClipLoader } from "react-spinners";
import type { PetRowProps } from "../types/pet.type";
import "../../../style/pets.css";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const PetRow = ({
    pets, loading, onEdit, onDelete, onUploadImage, onDeleteImage
}: PetRowProps) => {

    const [skeleton, setSkeleton] = useState(true);
    const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSkeleton(true);
        const timer = setTimeout(() => setSkeleton(false), 1000);
        return () => clearTimeout(timer);
    }, [pets.length]);

    const handleFileSelect = (petId: string, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) onUploadImage(petId, file);
        e.target.value = '';
    };

    if (skeleton) {
        return (
            <div className="pets-skeleton-wrapper">
                {[...Array(3)].map((_, index) => (
                    <div key={index} className="pet-skeleton-card">
                        <div className="skeleton-avatar"></div>
                        <div className="skeleton-line" style={{ width: '70%', height: '20px' }}></div>
                        <div className="skeleton-line" style={{ width: '40%', height: '16px' }}></div>
                        <div className="skeleton-line" style={{ width: '60%', height: '16px' }}></div>
                    </div>
                ))}
            </div>
        );
    }

    if (loading) {
        return (
            <div className="pets-loading">
                <ClipLoader color="#1D9E75" size={50} />
                <p>Cargando mascotas...</p>
            </div>
        );
    }

    if (!pets.length) {
        return (
            <div className="pets-empty">
                <PencilLine size={64} />
                <h3>No tienes ninguna mascota</h3>
                <p>Agrega tu primera mascota</p>
            </div>
        );
    }

    return (
        <div className="pets-container">
            <div className="pets-header">
                <span className="pets-count">
                    {pets.length} {pets.length === 1 ? 'Mascota' : 'Mascotas'}
                </span>
            </div>

            <div className="pets-grid">
                {pets.map((pet) => (
                    <div key={pet._id} className="pet-card">
                        <div className="pet-card-header">
                            <div className="pet-avatar">
                                {pet.avatarUrl ? (
                                    <img
                                        src={pet.avatarUrl}
                                        alt={pet.name}
                                        className="pet-avatar-img"
                                    />
                                ) : (
                                    <span className="pet-avatar-emoji">
                                        {pet.type === 'dog' ? <Dog /> : pet.type === 'cat' ? <Cat /> : '🐾'}
                                    </span>
                                )}

                                <button
                                    className="pet-avatar-upload-btn"
                                    onClick={() => fileInputRefs.current[pet._id]?.click()}
                                    title="Cambiar foto"
                                    type="button"
                                >
                                    <Camera size={14} />
                                </button>

                                {pet.avatarUrl && (
                                    <button
                                        className="pet-avatar-remove-btn"
                                        onClick={() => onDeleteImage(pet._id)}
                                        title="Quitar foto"
                                        type="button"
                                    >
                                        <X size={12} />
                                    </button>
                                )}

                                <input
                                    ref={(el) => { fileInputRefs.current[pet._id] = el; }}
                                    type="file"
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    onChange={(e) => handleFileSelect(pet._id, e)}
                                />
                            </div>
                            <div className="pet-title">
                                <h3 className="pet-name">{cap(pet.name)}</h3>
                                <span className="pet-type">
                                    {pet.type === 'dog' ? 'Perro' : pet.type === 'cat' ? 'Gato' : pet.type === 'bird' ? 'Loro' : 'Mascota'}
                                </span>
                            </div>
                        </div>

                        <div className="pet-card-body">
                            <div className="pet-info-row">
                                <div className="pet-info">
                                    <label>Raza</label>
                                    <p>{cap(pet.breed || 'No especificada')}</p>
                                </div>
                                <div className="pet-info">
                                    <label>Edad</label>
                                    <p>{pet.age} {pet.age === 1 ? 'año' : 'años'}</p>
                                </div>
                            </div>

                            <div className="pet-info-row">
                                <div className="pet-info">
                                    <label>Sexo</label>
                                    <p>{(pet.sex === 'male' || pet.sex === 'masculino') ? 'Macho' : 'Hembra'}</p>
                                </div>
                                <div className="pet-info">
                                    <label>Castrado</label>
                                    <p className={`castrado-badge ${
                                        pet.castrated === 'true' ? 'castrado-si' :
                                        pet.castrated === 'false' ? 'castrado-no' : 'castrado-unknown'
                                    }`}>
                                        {pet.castrated === 'true' ? 'Sí' : pet.castrated === 'false' ? 'No' : 'Desconozco'}
                                    </p>
                                </div>
                            </div>

                            {pet.weight && pet.weight > 0 && (
                                <div className="pet-info">
                                    <label>Peso</label>
                                    <p>{pet.weight} kg</p>
                                </div>
                            )}

                            {pet.birthDate && (
                                <div className="pet-info">
                                    <label>Fecha nacimiento</label>
                                    <p>{new Date(pet.birthDate).toLocaleDateString('es-AR')}</p>
                                </div>
                            )}
                        </div>

                        <div className="pet-card-footer">
                            <button
                                className="pet-btn-edit"
                                onClick={() => onEdit(pet)}
                                type="button"
                            >
                                <Pencil size={16} />
                                Editar
                            </button>
                            <button
                                className="pet-btn-event pet-btn-delete"
                                onClick={() => onDelete(pet._id)}
                                type="button"
                            >
                                <Trash2 size={16} />
                                Eliminar
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};