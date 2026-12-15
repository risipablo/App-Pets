import { useId } from "react";

interface Props {
    label: string;
    type?: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    required?: boolean;
    minLength?: number;
    autoComplete?: string;
}

export const ProfileFormField = ({
    label,
    type = "text",
    value,
    onChange,
    placeholder,
    required = false,
    minLength,
    autoComplete,
}: Props) => {
    const id = useId();
    return (
        <div className="profile-form-group">
            <label htmlFor={id}>{label}</label>
            <input
                id={id}
                type={type}
                value={value}
                placeholder={placeholder}
                required={required}
                minLength={minLength}
                autoComplete={autoComplete}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
};