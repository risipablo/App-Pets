import { useId, useState } from "react";
import type { PasswordInputsProps } from "../types/type.auth";
import { Eye, EyeClosed, Lock } from "lucide-react";

type Props = PasswordInputsProps & {
    label?: string;
    autoComplete?: string;
    autoFocus?: boolean;
    invalid?: boolean;
    delay?: number;
};

export const PasswordInput = ({
    onChange,
    placeholder,
    value,
    name = "password",
    required = true,
    label,
    autoComplete,
    autoFocus,
    invalid,
}: Props) => {
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const id = useId();

    return (
        <div className="auth-field">
            {label && (
                <label className="auth-label" htmlFor={id}>
                    {label}
                </label>
            )}

            <div className="auth-input-wrap">
                <Lock className="auth-input-icon" size={18} aria-hidden="true" />

                <input
                    id={id}
                    className={`auth-input has-icon has-toggle ${
                        invalid ? "is-invalid" : ""
                    }`}
                    type={showPassword ? "text" : "password"}
                    name={name}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    required={required}
                    autoComplete={autoComplete}
                    autoFocus={autoFocus}
                    aria-invalid={invalid || undefined}
                />

                <button
                    type="button"
                    className="auth-eye"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                    aria-pressed={showPassword}
                >
                    {showPassword ? <Eye size={18} /> : <EyeClosed size={18} />}
                </button>
            </div>
        </div>
    );
};