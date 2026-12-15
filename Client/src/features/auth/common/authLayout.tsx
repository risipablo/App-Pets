import { CalendarDays, Check, ClipboardClock, PawPrint, Wallet } from "lucide-react";
import type { AuthLayoutProps } from "../types/type.auth";
import "../style/auth.css";

export interface AuthStep {
    label: string;
    hint?: string;
}

interface AuthLayoutExtraProps {
    subtitle?: string;
    steps?: AuthStep[];
    currentStep?: number;
    brandTitle?: string;
    brandText?: string;
}

const FEATURES = [
    { icon: ClipboardClock, text: "Historial médico y vacunas al día" },
    { icon: Wallet, text: "Control de gastos y alimentación" },
    { icon: CalendarDays, text: "Calendario de eventos y dosis" },
];

const DEFAULT_BRAND_TITLE = "Todo sobre tu mascota, en un solo lugar";
const DEFAULT_BRAND_TEXT =
    "Historial médico, alimentación, gastos y calendario para cuidar mejor a quien más quieres.";

export const AuthLayout = ({
    children,
    title,
    subtitle,
    steps,
    currentStep = 0,
    brandTitle = DEFAULT_BRAND_TITLE,
    brandText = DEFAULT_BRAND_TEXT,
}: AuthLayoutProps & AuthLayoutExtraProps) => {
    return (
        <main className="auth-page">
            <div className="auth-shell">
                <aside className="auth-brand">
                    <div className="auth-brand-top">
                        <div className="auth-logo">
                            <PawPrint size={22} aria-hidden="true" />
                        </div>
                        <span className="auth-brand-name">My Pets</span>
                    </div>

                    <div className="auth-brand-body">
                        <div className="auth-brand-copy">
                            <h2 className="auth-brand-title">{brandTitle}</h2>
                            <p className="auth-brand-text">{brandText}</p>

                            {!steps && (
                                <ul className="auth-features">
                                    {FEATURES.map(({ icon: Icon, text }) => (
                                        <li key={text}>
                                            <span className="auth-feature-icon">
                                                <Icon size={18} aria-hidden="true" />
                                            </span>
                                            {text}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {steps && (
                            <ol className="auth-steps" aria-label="Progreso del registro">
                                {steps.map((s, i) => {
                                    const state =
                                        i < currentStep
                                            ? "is-done"
                                            : i === currentStep
                                            ? "is-current"
                                            : "";

                                    return (
                                        <li
                                            key={s.label}
                                            className={`auth-step ${state}`}
                                            aria-current={i === currentStep ? "step" : undefined}
                                        >
                                            <span className="auth-step-dot">
                                                {i < currentStep ? (
                                                    <Check size={16} aria-hidden="true" />
                                                ) : (
                                                    i + 1
                                                )}
                                            </span>
                                            <span className="auth-step-text">
                                                <span className="auth-step-label">{s.label}</span>
                                                {s.hint && (
                                                    <span className="auth-step-hint">{s.hint}</span>
                                                )}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ol>
                        )}
                    </div>
                </aside>

                <section className="auth-panel">
                    <div className="auth-panel-inner">
                        {steps && (
                            <p className="auth-step-count" aria-live="polite">
                                Paso {currentStep + 1} de {steps.length}
                            </p>
                        )}
                        <h1 className="auth-title">{title}</h1>
                        {subtitle && <p className="auth-subtitle">{subtitle}</p>}

                        {children}
                    </div>
                </section>
            </div>
        </main>
    );
};