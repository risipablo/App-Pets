import { useId } from "react";
import type { ChangeEvent } from "react";
import type { LucideIcon } from "lucide-react";

interface AuthInputProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    type?: 'text' | 'email';
    placeholder?: string;
    icon?: LucideIcon;
    autoComplete?: string;
    autoFocus?: boolean;
    required?: boolean;
    invalid?: boolean;
    hint?: string;
}

export const AuthInput = ({
    label,
    name,
    value,
    onChange,
    type = 'text',
    placeholder,
    icon: Icon,
    autoComplete,
    autoFocus,
    required = true,
    invalid,
    hint,
}: AuthInputProps) => {
    const id = useId();

    return (
        <div className="auth-field">
            <label className="auth-label" htmlFor={id}>{label}</label>

            <div className="auth-input-wrap">
                {Icon && <Icon className="auth-input-icon" size={18} aria-hidden="true" />}
                <input
                    id={id}
                    className={`auth-input ${Icon ? 'has-icon' : ''} ${invalid ? 'is-invalid' : ''}`}
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    autoFocus={autoFocus}
                    required={required}
                    aria-invalid={invalid || undefined}
                />
            </div>

            {hint && <p className="auth-hint">{hint}</p>}
        </div>
    );
};