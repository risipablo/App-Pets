/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import axiosInstance from "../utils/axiosIntance";
import { ProfileFormField } from "../components/layout/profileFormField";

const GENDERS = [
    { value: "", label: "Seleccionar" },
    { value: "masculino", label: "Masculino" },
    { value: "femenino", label: "Femenino" },
    { value: "otro", label: "Otro" },
    { value: "prefiero_no_decir", label: "Prefiero no decir" },
];

const ProfileEditPage = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        country: "",
        city: "",
        birthDate: "",
        gender: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const fetchProfile = () => {
        setLoading(true);
        axiosInstance
            .get("/api/user/profile")
            .then((res) => {
                const u = res.data;
                setFormData({
                    name: u?.name || "",
                    email: u?.email || "",
                    phone: u?.phone || "",
                    country: u?.country || "",
                    city: u?.city || "",
                    birthDate: u?.birthDate ? u.birthDate.slice(0, 10) : "",
                    gender: u?.gender || "",
                });
            })
            .catch(() => toast.error("No se pudo cargar el perfil"))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleChange = (field: keyof typeof formData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await axiosInstance.put("/api/user/profile", {
                name: formData.name,
                email: formData.email,
                phone: formData.phone || null,
                country: formData.country || null,
                city: formData.city || null,
                birthDate: formData.birthDate || null,
                gender: formData.gender || null,
            });
            toast.success("Perfil actualizado");
            window.dispatchEvent(new Event("user-updated"));
            fetchProfile();
        } catch (err: any) {
            toast.error(err?.response?.data?.error || "Error al actualizar");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="profile-card profile-card--loading">
                <div className="profile-refresh-loader">
                    <span className="profile-spinner" />
                    <span>Actualizando sección...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container-pages">
            <h3>Editar datos personales</h3>
            <form onSubmit={handleSubmit} className="profile-form">
                <div className="profile-form-row">
                    <ProfileFormField
                        label="Nombre de usuario *"
                        value={formData.name}
                        onChange={(v) => handleChange("name", v)}
                        placeholder="Tu nombre"
                        required
                        autoComplete="username"
                    />
                    <ProfileFormField
                        label="Correo electrónico *"
                        type="email"
                        value={formData.email}
                        onChange={(v) => handleChange("email", v)}
                        placeholder="ejemplo@correo.com"
                        required
                        autoComplete="email"
                    />
                </div>

                <div className="profile-form-row">
                    <ProfileFormField
                        label="Teléfono"
                        value={formData.phone}
                        onChange={(v) => handleChange("phone", v)}
                        placeholder="Ej: +54 11 1234-5678"
                        autoComplete="tel"
                    />
                    <div className="profile-form-group">
                        <label>Fecha de nacimiento</label>
                        <input
                            type="date"
                            value={formData.birthDate}
                            max={new Date().toISOString().slice(0, 10)}
                            onChange={(e) => handleChange("birthDate", e.target.value)}
                        />
                    </div>
                </div>

                <div className="profile-form-row">
                    <div className="profile-form-group">
                        <label>Género</label>
                        <select
                            value={formData.gender}
                            onChange={(e) => handleChange("gender", e.target.value)}
                        >
                            {GENDERS.map((g) => (
                                <option key={g.value} value={g.value}>
                                    {g.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <ProfileFormField
                        label="País"
                        value={formData.country}
                        onChange={(v) => handleChange("country", v)}
                        placeholder="Ej: Argentina"
                        autoComplete="country-name"
                    />
                </div>

                <ProfileFormField
                    label="Ciudad"
                    value={formData.city}
                    onChange={(v) => handleChange("city", v)}
                    placeholder="Ej: Buenos Aires"
                    autoComplete="address-level2"
                />

                <button type="submit" disabled={saving}>
                    {saving ? (
                        <span className="profile-logout-loading">
                            <span className="profile-spinner" />
                            Guardando y actualizando...
                        </span>
                    ) : (
                        "Guardar cambios"
                    )}
                </button>
            </form>
        </div>
    );
};

export default ProfileEditPage;