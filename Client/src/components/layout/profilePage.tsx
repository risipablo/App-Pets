/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
    User, Key, MessageSquare, Info, PawPrint, LogOut, Trash2, ChevronRight
} from "lucide-react";
import "../../style/profile.css";
import axiosInstance from "../../utils/axiosIntance";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const NAV_ITEMS = [
    { to: "/profile/edit", label: "Datos personales", desc: "Editá tu nombre y datos", icon: User, end: true },
    { to: "/profile/password", label: "Contraseña", desc: "Cambiá tu contraseña de acceso", icon: Key, end: false },
    { to: "/profile/suggestions", label: "Sugerencias", desc: "Contanos qué te gustaría mejorar de la app", icon: MessageSquare, end: false },
    { to: "/profile/about", label: "Acerca de la app", desc: "Conocé para qué sirve y cómo usarla", icon: Info, end: false },
    { to: "/pet", label: "Mis Mascotas", desc: "Gestioná tus mascotas registradas", icon: PawPrint, end: false },
];

const ProfileLayout = () => {
    const [userName, setUserName] = useState<string>("Usuario");
    const [loggingOut, setLoggingOut] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const loadProfile = () => {
            const token = localStorage.getItem("token");
            if (!token) return;
            axiosInstance
                .get("/api/user/profile")
                .then((res) => {
                    if (res.data?.name) setUserName(res.data.name);
                })
                .catch(() => {});
        };

        loadProfile();
        window.addEventListener("user-updated", loadProfile);
        return () => window.removeEventListener("user-updated", loadProfile);
    }, []);

    const handleLogout = async () => {
        setLoggingOut(true);
        try {
            await axiosInstance.post("/api/auth/logout");
        } catch {
            /* empty */
        }
        setTimeout(() => {
            localStorage.removeItem("token");
            localStorage.removeItem("selectedPetId");
            navigate("/login");
            window.location.reload();
        }, 600);
    };

    const handleDeleteAccount = async () => {
        const confirmed = window.confirm(
            "¿Estás seguro? Se borrarán todos tus datos y mascotas. Esta acción es irreversible."
        );
        if (!confirmed) return;

        const password = window.prompt("Ingresá tu contraseña para confirmar la eliminación:");
        if (!password) return;

        try {
            await axiosInstance.delete("/api/user/account", { data: { password } });
            localStorage.clear();
            navigate("/login");
            window.location.reload();
        } catch (err: any) {
            alert(err?.response?.data?.error || "Error al eliminar cuenta");
        }
    };

    return (
        <div className="container-pages profile-page">
            <div className="profile-header">
                <div className="profile-avatar-big">
                    {userName.trim().charAt(0).toUpperCase() || "U"}
                </div>
                <div>
                    <h2>Perfil de {cap(userName)}</h2>
                </div>
            </div>

            <div className="profile-content">
                <aside className="profile-sidebar">
                    <div className="profile-options-list">
                        {NAV_ITEMS.map(({ to, label, desc, icon: Icon, end }) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={end}
                                className={({ isActive }) =>
                                    `profile-option-row ${isActive ? "is-active" : ""}`
                                }
                            >
                                <div className="profile-option-icon"><Icon size={20} /></div>
                                <div className="profile-option-text">
                                    <span className="profile-option-label">{label}</span>
                                    <span className="profile-option-desc">{desc}</span>
                                </div>
                                <ChevronRight size={18} className="profile-option-arrow" />
                            </NavLink>
                        ))}
                    </div>

                    <div className="profile-sidebar-footer">
                        <button
                            type="button"
                            className="profile-btn-logout"
                            onClick={handleLogout}
                            disabled={loggingOut}
                        >
                            {loggingOut ? (
                                <span className="profile-logout-loading">
                                    <span className="profile-spinner" />
                                    Cerrando sesión...
                                </span>
                            ) : (
                                <>
                                    <LogOut size={16} /> Cerrar Sesión
                                </>
                            )}
                        </button>
                        <button
                            type="button"
                            className="profile-btn-delete"
                            onClick={handleDeleteAccount}
                            disabled={loggingOut}
                        >
                            <Trash2 size={16} /> Borrar cuenta
                        </button>
                    </div>
                </aside>

                <main className="profile-main">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default ProfileLayout;