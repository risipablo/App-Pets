import type { AuthLayoutProps } from "../types/type.auth";

export const AuthLayout = ({
    children,
    title
}:AuthLayoutProps) => {
    return(
        <div>
            <div>
                <h2> {title}</h2>
                {children}
            </div>
        </div>
    )
}