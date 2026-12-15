import { useState } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import axiosInstance from "../utils/axiosIntance";
import { ProfileFormField } from "../components/layout/profileFormField";


const ProfilePasswordPage = () => {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [saving, setSaving] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            toast.error("Las contraseñas nuevas no coinciden");
            return;
        }
        setSaving(true);
        try {
            await axiosInstance.put("/api/user/password", { currentPassword, newPassword });
            toast.success("Contraseña actualizada");
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } catch (err: unknown) {
            const errorMessage = axios.isAxiosError<{ error?: string }>(err)
                ? err.response?.data?.error
                : undefined;
            toast.error(errorMessage || "Error al cambiar contraseña");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="container-pages">
            <h3>Cambiar contraseña</h3>
            <form onSubmit={handleSubmit} className="profile-form">
                <ProfileFormField
                    label="Contraseña actual"
                    type="password"
                    value={currentPassword}
                    onChange={setCurrentPassword}
                    autoComplete="current-password"
                />
                <ProfileFormField
                    label="Nueva contraseña"
                    type="password"
                    value={newPassword}
                    onChange={setNewPassword}
                    minLength={8}
                    autoComplete="new-password"
                />
                <ProfileFormField
                    label="Confirmar nueva contraseña"
                    type="password"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    minLength={8}
                    autoComplete="new-password"
                />
                <button type="submit" disabled={saving}>
                    {saving ? "Actualizando..." : "Cambiar contraseña"}
                </button>
            </form>
        </div>
    );
};

export default ProfilePasswordPage;