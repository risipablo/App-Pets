import type { AuthButtonProps } from "../types/type.auth";

export const AuthButton = ({
    loading,
    text,
    type
}:AuthButtonProps) => {

    return(
        <button
            type={type}
            disabled={loading}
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