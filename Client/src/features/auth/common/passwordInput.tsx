import { useState } from "react";
import type { PasswordInputsProps } from "../types/type.auth";
import { Eye, EyeClosed } from "lucide-react";

export const PasswordInput = ({
    onChange,
    placeholder,
    value,
    name = 'password',
    required = true
}:PasswordInputsProps) => {

    const [showPassword,setShowPassword] = useState<boolean>(false)

    return(
        <div className="password-container">
            <input 
                type={showPassword ? 'text' : 'password'}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
            />
                     
         <span
            onClick={() => setShowPassword(!showPassword)}
            role="button"
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
         >
            {showPassword ? <Eye/> : <EyeClosed />}
         </span>

        </div>
    )
}