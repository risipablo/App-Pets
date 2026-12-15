import { useState, type ChangeEvent, type FormEvent } from "react";
import type { AuthenticatedProps } from "../../../types/authenticated.types";
import type { RegisterFromData } from "../types/type.auth";
import { UseAuth } from "../hook/useAuth";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthLayout } from "../common/authLayout";
import { PasswordInput } from "../common/passwordInput";
import { AuthButton } from "../common/authButton";
import { AuthInput } from "../common/authInput";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, CheckCircle2 } from "lucide-react";
import { PasswordChecklist } from "../common/passwordCheckList";

const STEPS = [
    { label: "Cuenta", hint: "Email y nombre" },
    { label: "Seguridad", hint: "Creá tu contraseña" },
    { label: "Confirmación", hint: "Finalizar registro" },
];

const RegisterComponent = ({ setIsAuthenticated }: AuthenticatedProps) => {
    const [formData, setFormData] = useState<RegisterFromData>({
        email: "",
        name: "",
        password: "",
        confirmPassword: "",
    });
    const [step, setStep] = useState(0);

    const { register, error, loading } = UseAuth();
    const navigate = useNavigate();

    const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { name, value, type } = e.target;
        if (type === "email") {
            setFormData({ ...formData, email: value });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const isStep0Valid = formData.email.trim() !== "" && formData.name.trim() !== "";
    const isPasswordValid =
        formData.password.length >= 8 &&
        /[A-Z]/.test(formData.password) &&
        /[a-z]/.test(formData.password) &&
        /\d/.test(formData.password) &&
        /[^A-Za-z0-9]/.test(formData.password);
    const isStep1Valid = isPasswordValid && formData.password === formData.confirmPassword;

    const nextStep = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
    const prevStep = () => setStep((s) => Math.max(s - 1, 0));

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (step === 0) {
            if (isStep0Valid) nextStep();
            return;
        }

        if (step === 1) {
            if (isStep1Valid) nextStep();
            return;
        }

        const ok = await register({
            email: formData.email,
            password: formData.password,
            name: formData.name,
        });

        if (ok) {
            setIsAuthenticated(false);
            navigate("/login", {
                state: { message: "¡Cuenta creada con éxito! Iniciá sesión." },
            });
        }
    };

    const renderStepContent = () => {
        if (step === 0) {
            return (
                <motion.div
                    key="step0"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="auth-step-body"
                >
                    <AuthInput
                        label="Correo electrónico"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="ejemplo@correo.com"
                        icon={Mail}
                        autoComplete="email"
                        required
                    />
                    <AuthInput
                        label="Nombre de usuario"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Tu nombre"
                        icon={User}
                        autoComplete="username"
                        required
                    />
                </motion.div>
            );
        }

        if (step === 1) {
            return (
                <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="auth-step-body"
                >
                    <PasswordInput
                        label="Contraseña"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Crea una contraseña segura"
                        autoComplete="new-password"
                    />
                    <PasswordChecklist password={formData.password} />
                    <PasswordInput
                        label="Confirmar contraseña"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Repite la contraseña"
                        autoComplete="new-password"
                        invalid={
                            formData.confirmPassword !== "" &&
                            formData.password !== formData.confirmPassword
                        }
                    />
                    {formData.confirmPassword !== "" &&
                        formData.password !== formData.confirmPassword && (
                            <p className="auth-hint auth-hint--error">
                                Las contraseñas no coinciden.
                            </p>
                        )}
                </motion.div>
            );
        }

        return (
            <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="auth-step-body"
            >
                <div
                    style={{
                        background: "#f9fafb",
                        padding: 16,
                        borderRadius: 12,
                        border: "1px solid #e5e7eb",
                        textAlign: "center",
                    }}
                >
                    <CheckCircle2 size={40} color="#1D9E75" style={{ margin: "0 auto 8px" }} />
                    <p style={{ margin: 0, fontSize: 14, color: "#374151" }}>
                        Todo listo para crear tu cuenta.
                    </p>
                    <p style={{ margin: "4px 0 0", fontSize: 12, color: "#6b7280" }}>
                        Al confirmar, serás redirigido al inicio de sesión.
                    </p>
                </div>
            </motion.div>
        );
    };

    return (
        <AuthLayout
            title="Crear Cuenta"
            subtitle="Completá los pasos para empezar"
            steps={STEPS}
            currentStep={step}
        >
            <form onSubmit={handleSubmit} className="auth-form">
                <AnimatePresence mode="wait">{renderStepContent()}</AnimatePresence>

                {error && (
                    <motion.p
                        className="message error"
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                    >
                        {error}
                    </motion.p>
                )}

                <div className="auth-actions" style={{ marginTop: 16 }}>
                    {step > 0 && (
                        <AuthButton
                            type="button"
                            text="Atrás"
                            variant="ghost"
                            onClick={prevStep}
                            loading={false}
                            disabled={loading}
                        />
                    )}
                    <AuthButton
                        type="submit"
                        text={step < 2 ? "Siguiente" : "Confirmar registro"}
                        loading={loading}
                        disabled={
                            step === 0
                                ? !isStep0Valid
                                : step === 1
                                ? !isStep1Valid
                                : false
                        }
                    />
                </div>
            </form>

            <motion.div className="auth-switch" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p>
                    ¿Ya tenés cuenta?{" "}
                    <NavLink to="/login" className="auth-link">
                        Iniciá sesión
                    </NavLink>
                </p>
            </motion.div>
        </AuthLayout>
    );
};

export default RegisterComponent;