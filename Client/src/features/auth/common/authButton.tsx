import type { AuthButtonProps } from "../types/type.auth";


type Props = AuthButtonProps & {
    variant?: 'primary' | 'ghost';
    onClick?: () => void;
    disabled?: boolean;
};

export const AuthButton = ({
    loading,
    text,
    type,
    variant = 'primary',
    onClick,
    disabled,
}:Props) => {

    return(
        <button
            type={type}
            className={`auth-btn ${variant === 'ghost' ? 'auth-btn--ghost' : ''}`}
            onClick={onClick}
            disabled={loading || disabled}
        >
      {loading ? (
          <span className="button-loading">
              Cargando
              <span className="loading-dots">
                  <span></span>
                  <span></span>
                  <span></span>
              </span>
          </span>
      ) : (
          text
      )}
        </button>
    )
}