import { Beef, Calculator, Calendar, ClipboardClock, EllipsisVertical, HeartPlus, House, LandPlot, Paperclip, Wallet, X, ChevronDown, Dog, Cat, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import type { IPet } from "../../features/pets/types/pet.type";
import "../../style/navbar.css";
import { usePetContext } from "../../features/enfermedades/context/petContext";

export const MAX_PETS = 5;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [petDropdownOpen, setPetDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    // Usamos el contexto global en lugar del hook local
    const { pets, selectedPet, setSelectedPet, loading } = usePetContext();

    const limitReached = pets.length >= MAX_PETS;

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setPetDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Con el menú abierto, la tecla Escape lo cierra
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
                document.body.classList.remove('sidebar-open-mobile');
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
            document.body.classList.add('sidebar-open-mobile');
        } else {
            document.body.classList.remove('sidebar-open-mobile');
        }
    };

    const closeMenu = () => {
        setIsOpen(false);
        document.body.classList.remove('sidebar-open-mobile');
    };

    const handleSelectPet = (pet: IPet) => {
        setSelectedPet(pet); // setSelectedPet del contexto ya guarda en localStorage
        setPetDropdownOpen(false);
    };

    const handleGoToPets = () => {
        setPetDropdownOpen(false);
        closeMenu();
        navigate('/pet');
    };

    const handleAddPet = () => {
        setPetDropdownOpen(false);
        closeMenu();
        navigate('/pet?nueva=1');
    };

    const getPetTypeLabel = (type: string) => {
        if (type === 'dog') return 'Perro';
        if (type === 'cat') return 'Gato';
        if (type === 'bird') return 'Loro';
        return 'Mascota';
    };

    const renderPetAvatar = (pet: IPet, size: 'sm' | 'md' = 'md') => {
        if (pet.avatarUrl) {
            return <img src={pet.avatarUrl} alt={pet.name} className={`selected-pet-img selected-pet-img--${size}`} />;
        }
        return (
            <span className={`selected-pet-avatar-placeholder selected-pet-avatar-placeholder--${size}`}>
                {pet.type === 'dog' ? <Dog size={size === 'md' ? 22 : 16} /> :
                 pet.type === 'cat' ? <Cat size={size === 'md' ? 22 : 16} /> : '🐾'}
            </span>
        );
    };

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 950) {
                setIsOpen(false);
                document.body.classList.remove('sidebar-open-mobile');
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <>
            {/* Siempre en el DOM: así el fondo también se desvanece al cerrar */}
            <div
                className={`navbar-overlay ${isOpen ? 'open' : ''}`}
                onClick={closeMenu}
                aria-hidden="true"
            ></div>

            <nav>
                <div className="container-navbar">
                    <div className="navbar">
                        <button
                            type="button"
                            onClick={toggleMenu}
                            className={`menu-icon ${isOpen ? 'open' : ''}`}
                            aria-label="Abrir menú"
                            aria-expanded={isOpen}
                            aria-controls="app-menu"
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>

                        <div id="app-menu" className={`menu ${isOpen ? 'open' : ''}`}>
                            <div className="menu-header">
                                <div>
                                    <h1>My Pets</h1>
                                </div>
                                <button
                                    type="button"
                                    className="close-btn-mobile"
                                    onClick={closeMenu}
                                    aria-label="Cerrar menú"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="selected-pet-wrapper" ref={dropdownRef}>
                                <div
                                    className="selected-pet"
                                    onClick={() => setPetDropdownOpen(!petDropdownOpen)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            setPetDropdownOpen(!petDropdownOpen);
                                        }
                                    }}
                                    role="button"
                                    tabIndex={0}
                                    aria-expanded={petDropdownOpen}
                                    aria-haspopup="listbox"
                                >
                                    <div className="selected-pet-avatar">
                                        {loading ? (
                                            <span className="selected-pet-avatar-placeholder">…</span>
                                        ) : selectedPet ? (
                                            renderPetAvatar(selectedPet)
                                        ) : (
                                            <span className="selected-pet-avatar-placeholder">🐾</span>
                                        )}
                                    </div>
                                    <div className="selected-pet-info">
                                        <p className="selected-pet-name">
                                            {cap(loading ? 'Cargando...' : selectedPet ? selectedPet.name : 'Sin mascotas')}
                                        </p>
                                        <p className="selected-pet-type">
                                            {selectedPet ? getPetTypeLabel(selectedPet.type) : 'Agregá una mascota'}
                                        </p>
                                    </div>
                                    <ChevronDown
                                        size={18}
                                        className={`selected-pet-chevron ${petDropdownOpen ? 'open' : ''}`}
                                    />
                                </div>

                                {petDropdownOpen && (
                                    <div className="pet-dropdown">
                                        {pets.length === 0 ? (
                                            <div className="pet-dropdown-empty">
                                                <p>No tenés mascotas registradas</p>
                                            </div>
                                        ) : (
                                            <ul className="pet-dropdown-list" role="listbox">
                                                {pets.map((p) => (
                                                    <li
                                                        key={p._id}
                                                        role="option"
                                                        aria-selected={selectedPet?._id === p._id}
                                                        className={`pet-dropdown-item ${selectedPet?._id === p._id ? 'active' : ''}`}
                                                        onClick={() => handleSelectPet(p)}
                                                    >
                                                        <div className="pet-dropdown-avatar">
                                                            {renderPetAvatar(p, 'sm')}
                                                        </div>
                                                        <div className="pet-dropdown-info">
                                                            <p className="pet-dropdown-name">{cap(p.name)}</p>
                                                            <p className="pet-dropdown-type">{getPetTypeLabel(p.type)}</p>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        <div className="pet-dropdown-actions">
                                            <button
                                                className="pet-dropdown-add"
                                                onClick={handleAddPet}
                                                disabled={limitReached}
                                                type="button"
                                            >
                                                <Plus size={14} />
                                                Agregar mascota
                                            </button>

                                            {limitReached && (
                                                <p className="pet-dropdown-limit">
                                                    Alcanzaste el máximo de {MAX_PETS} mascotas
                                                </p>
                                            )}

                                            {pets.length > 0 && (
                                                <button
                                                    className="pet-dropdown-manage"
                                                    onClick={handleGoToPets}
                                                    type="button"
                                                >
                                                    Gestionar mascotas
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="menu-links">
                                <NavLink to="/dashboard" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                                    <House size={20} />
                                    <span>Inicio</span>
                                </NavLink>

                                <NavLink to="/historial" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                                    <ClipboardClock size={20} />
                                    <span>Historial médico</span>
                                </NavLink>

                                <NavLink to="/places" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                                    <LandPlot size={20} />
                                    <span>Lugares frecuentes</span>
                                </NavLink>

                                <NavLink to="/food" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                                    <Beef size={20} />
                                    <span>Alimentación</span>
                                </NavLink>

                                <NavLink to="/healts" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                                    <HeartPlus size={20} />
                                    <span>Enfermedades</span>
                                </NavLink>

                                <NavLink to="/spend" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                                    <Wallet size={20} />
                                    <span>Gastos</span>
                                </NavLink>

                                <NavLink to="/calendar" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                                    <Calendar size={20} />
                                    <span>Calendario</span>
                                </NavLink>

                                <NavLink to="/files" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                                    <Paperclip size={20} />
                                    <span>Archivos</span>
                                </NavLink>

                                <NavLink to="/racion" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                                    <Calculator size={20} />
                                    <span>Calcular ración</span>
                                </NavLink>
                            </div>

                            <div className="menu-footer">
                                <div className="user-info">
                                    <div className="user-avatar">U</div>
                                    <div className="user-details">
                                        <p className="user-name">Usuario</p>
                                        <EllipsisVertical size={16} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
}