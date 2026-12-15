import { useState } from "react";
import { toast } from "react-hot-toast";

const ProfileSuggestionsPage = () => {
    const [text, setText] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("¡Gracias por tu sugerencia!");
        setText("");
    };

    return (
        <div className="container-pages">
            <h3>Sugerencias</h3>
            <p style={{ color: "#6b7280", fontSize: 14, marginTop: 0 }}>
                Contanos qué te gustaría mejorar de la app.
            </p>
            <form onSubmit={handleSubmit} className="profile-form">
                <textarea
                    className="profile-textarea"
                    rows={5}
                    placeholder="Escribí tu sugerencia aquí..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    required
                />
                <button type="submit">Enviar sugerencia</button>
            </form>
        </div>
    );
};

export default ProfileSuggestionsPage;