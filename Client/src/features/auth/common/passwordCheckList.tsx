import { Check, Circle } from "lucide-react";

const PASSWORD_RULES: { label: string; test: (password: string) => boolean }[] = [
    { label: "Al menos 8 caracteres", test: (password) => password.length >= 8 },
    { label: "Una letra mayúscula", test: (password) => /[A-Z]/.test(password) },
    { label: "Una letra minúscula", test: (password) => /[a-z]/.test(password) },
    { label: "Un número", test: (password) => /\d/.test(password) },
    { label: "Un carácter especial", test: (password) => /[^A-Za-z0-9]/.test(password) },
];

export const PasswordChecklist = ({ password }: { password: string }) => {
    return (
        <ul className="auth-checklist" aria-label="Requisitos de la contraseña">
            {PASSWORD_RULES.map((rule: { label: string; test: (password: string) => boolean }) => {
                const met = rule.test(password);

                return (
                    <li key={rule.label} className={met ? 'is-met' : ''}>
                        {met ? <Check size={14} aria-hidden="true" /> : <Circle size={14} aria-hidden="true" />}
                        <span className="auth-sr-only">{met ? 'Cumplido: ' : 'Pendiente: '}</span>
                        <span>{rule.label}</span>
                    </li>
                );
            })}
        </ul>
    );
};