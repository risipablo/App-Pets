import { useState, type ChangeEvent, type FormEvent } from "react";
import type { AuthenticatedProps } from "../../../types/authenticated.types";
import type { LoginData } from "../types/type.auth";
import { UseAuth } from "../hook/useAuth";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { AuthLayout } from "../common/authLayout";
import { motion } from "framer-motion";
import { AuthButton } from "../common/authButton";
import { PasswordInput } from "../common/passwordInput";
import { AuthInput } from "../common/authInput";
import { Mail } from "lucide-react";

interface LocationState {
    message?: string;
}

const LoginComponent = ({ setIsAuthenticated }: AuthenticatedProps) => {
    const [formData, setFormData] = useState<LoginData>({
        email: "",
        password: "",
    });

    const { loading, login, error } = UseAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const successMessage = (location.state as LocationState | null)?.message;

    const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { name, value, type } = e.target;

        if (type === "email") {
            setFormData({ ...formData, email: value });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        await login(formData);
        setIsAuthenticated(true);
        navigate("/dashboard");
    };

    return (
        <AuthLayout title="Iniciar Sesión">
            <motion.form
                onSubmit={handleSubmit}
                className="auth-form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
            >
                {successMessage && (
                    <motion.p
                        className="message success"
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                    >
                        {successMessage}
                    </motion.p>
                )}

                <AuthInput
                    label="Correo electrónico"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Ingrese correo electrónico"
                    icon={Mail}
                    autoComplete="email"
                    required
                />

                <PasswordInput
                    label="Contraseña"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Ingrese contraseña"
                    autoComplete="current-password"
                />

                <AuthButton loading={loading} text="Iniciar Sesión" type="submit" />

                {error && (
                    <motion.p
                        className="message error"
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                    >
                        {error}
                    </motion.p>
                )}
            </motion.form>

            <motion.div
                className="auth-switch"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                <p>
                    ¿No tenés cuenta?{" "}
                    <NavLink to="/register" className="auth-link">
                        Registrate
                    </NavLink>
                </p>
            </motion.div>
        </AuthLayout>
    );
};

export default LoginComponent;