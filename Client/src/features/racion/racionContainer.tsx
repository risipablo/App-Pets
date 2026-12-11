import { useState, useEffect } from "react";
import { Calculator, Utensils, Sparkles, HelpCircle, RotateCcw, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { usePetContext } from "../enfermedades/context/petContext";
import { useAlimentacion } from "../alimentacion/hook/useAlimentacion";

const FACTORES = [
    { id: 'castrado', label: 'Adulto castrado', factor: 1.6 },
    { id: 'entero', label: 'Adulto entero', factor: 1.8 },
    { id: 'cachorro_menor', label: 'Cachorro (< 4 meses)', factor: 3.0 },
    { id: 'cachorro_mayor', label: 'Cachorro (> 4 meses)', factor: 2.0 },
    { id: 'perder_peso', label: 'Pérdida de peso', factor: 1.0 },
    { id: 'ganar_peso', label: 'Aumento de peso', factor: 1.4 },
];

export const RacCalculator = () => {
    const { selectedPet } = usePetContext();
    const { alimentaciones } = useAlimentacion(selectedPet?._id || null);

    const [peso, setPeso] = useState<number>(0);
    const [factorActividad, setFactorActividad] = useState<string>('castrado');
    const [kcalAlimento, setKcalAlimento] = useState<number>(0);
    const [vecesAlDia, setVecesAlDia] = useState<number>(2);
    const [resultado, setResultado] = useState<number | null>(null);

    // Estado para el modal de instrucciones
    const [showHelp, setShowHelp] = useState(false);

    useEffect(() => {
        
        const hasSeenHelp = localStorage.getItem('hasSeenRacionHelp');
        if (!hasSeenHelp) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setShowHelp(true);
        }

        if (selectedPet) {
            setPeso(Number(selectedPet.weight) || 0);
        }
        if (alimentaciones.length > 0) {
            setVecesAlDia(alimentaciones[0].vecesAlDia || 2);
        }
    }, [selectedPet, alimentaciones]);

    const handleCloseHelp = () => {
        localStorage.setItem('hasSeenRacionHelp', 'true');
        setShowHelp(false);
    };

    const handleReset = () => {
        setPeso(Number(selectedPet?.weight) || 0);
        setFactorActividad('castrado');
        setKcalAlimento(0);
        setVecesAlDia(2);
        setResultado(null);
    };

    const calcularRacion = (e: React.FormEvent) => {
        e.preventDefault();
        const comidasPorDia = Number.isFinite(vecesAlDia) ? Math.min(6, Math.max(1, vecesAlDia)) : 2;
        setVecesAlDia(comidasPorDia);
        if (peso <= 0 || kcalAlimento <= 0) return;

        // 1. Peso Metabólico (PM)
        const pm = Math.pow(peso, 0.75);
        
        // 2. Requerimiento Energético en Reposo (RER)
        const rer = 70 * pm;

        // 3. Requerimiento Energético Diario (DER)
        const factor = FACTORES.find(f => f.id === factorActividad)?.factor || 1.6;
        const der = rer * factor;

        // 4. Gramos al día (DER / kcal/kg * 1000)
        const gramosDia = (der / kcalAlimento) * 1000;
        
        setResultado(Math.round(gramosDia));
    };

    if (!selectedPet) {
        return (
            <div className="enfermedad-empty">
                <Calculator size={64} />
                <h3>Seleccioná una mascota</h3>
                <p>Necesitamos saber de quién es la ración para calcularla.</p>
            </div>
        );
    }

    return (
        <>
            <div className="dash-main-grid" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
                
                {/* FORMULARIO DE ENTRADA */}
                <div className="enfermedad-card">
                    <div className="enfermedad-card-header">
                        <div className="enfermedad-card-title">
                            <div className="enfermedad-card-icon"><Calculator size={20} /></div>
                            <h3>Datos para el cálculo</h3>
                        </div>
                        {/* Botón de Ayuda (?) para volver a abrir el modal */}
                        <button 
                            type="button" 
                            onClick={() => setShowHelp(true)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}
                            title="¿Cómo funciona?"
                        >
                            <HelpCircle size={20} />
                        </button>
                    </div>
                    
                    <form onSubmit={calcularRacion} className="enfermedad-card-body">
                        <div className="enfermedad-form-group">
                            <label>Peso actual de {selectedPet.name} (kg) *</label>
                            <input 
                                type="number" 
                                step="0.1"
                                className="enfermedad-input" 
                                required 
                                value={peso || ''} 
                                onChange={e => setPeso(Number(e.target.value))} 
                                placeholder="Ej: 12.5"
                            />
                        </div>

                        <div className="enfermedad-form-group">
                            <label>Condición / Actividad *</label>
                            <select 
                                className="enfermedad-input" 
                                value={factorActividad} 
                                onChange={e => setFactorActividad(e.target.value)}
                            >
                                {FACTORES.map(f => (
                                    <option key={f.id} value={f.id}>{f.label}</option>
                                ))}
                            </select>
                        </div>

                        <div className="enfermedad-form-group">
                            <label>Calorías del alimento (kcal/kg) *</label>
                            <input 
                                type="number" 
                                className="enfermedad-input" 
                                required 
                                value={kcalAlimento || ''} 
                                onChange={e => setKcalAlimento(Number(e.target.value))} 
                                placeholder="Ej: 3500 (suele estar en el paquete)"
                            />
                            <small style={{ color: '#6b7280', marginTop: 4 }}>
                                Buscá el dato de "Energía Metabólica" en la bolsa de comida.
                            </small>
                        </div>

                        <div className="enfermedad-form-group">
                            <label>Comidas al día</label>
                            <input 
                                type="number" 
                                min="1"
                                max="6"
                                className="enfermedad-input" 
                                value={vecesAlDia} 
                                onChange={e => setVecesAlDia(Number(e.target.value))} 
                            />
                        </div>

                        <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                            <button type="submit" className="enfermedad-btn enfermedad-btn-primary" style={{ flex: 1 }}>
                                <Calculator size={18} /> Calcular Ración
                            </button>
                            <button type="button" className="enfermedad-btn enfermedad-btn-secondary" onClick={handleReset} title="Limpiar formulario">
                                <RotateCcw size={18} />
                            </button>
                        </div>
                    </form>
                </div>

                {/* RESULTADO */}
                <div>
                    {resultado !== null ? (
                        <div className="enfermedad-card" style={{ border: '2px solid #1D9E75', background: '#f0fdf4' }}>
                            <div className="enfermedad-card-body" style={{ textAlign: 'center', padding: '40px 20px' }}>
                                <Sparkles size={48} color="#1D9E75" style={{ margin: '0 auto 16px' }} />
                                <h3 style={{ fontSize: 18, color: '#374151', marginBottom: 8 }}>Ración diaria recomendada</h3>
                                
                                <div style={{ fontSize: 56, fontWeight: 800, color: '#1D9E75', lineHeight: 1 }}>
                                    {resultado} <span style={{ fontSize: 24 }}>g</span>
                                </div>
                                
                                <p style={{ color: '#6b7280', marginTop: 16 }}>
                                    de alimento por día.
                                </p>

                                <div style={{ background: '#fff', padding: 16, borderRadius: 12, marginTop: 24, border: '1px solid #dcfce7' }}>
                                    <p style={{ margin: 0, fontWeight: 600, color: '#374151' }}>
                                        Dividí en {vecesAlDia} {vecesAlDia === 1 ? 'comida' : 'comidas'} de:
                                    </p>
                                    <p style={{ margin: '4px 0 0', fontSize: 20, fontWeight: 700, color: '#16a34a' }}>
                                        {Math.round(resultado / (vecesAlDia >= 1 ? vecesAlDia : 1))} g
                                    </p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="enfermedad-empty" style={{ height: '100%', minHeight: 300, border: '1px dashed #d1d5db', borderRadius: 14 }}>
                            <Utensils size={48} color="#9ca3af" />
                            <h3>Esperando datos</h3>
                            <p>Completá el formulario para ver la ración ideal.</p>
                        </div>
                    )}
                </div>

            </div>

            {/* MODAL DE INSTRUCCIONES */}
            <AnimatePresence>
                {showHelp && (
                    <motion.div className="enfermedad-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <motion.div className="enfermedad-modal-content" onClick={e => e.stopPropagation()}>
                            <div className="enfermedad-modal-header">
                                <div className="enfermedad-modal-icon"><HelpCircle size={22} /></div>
                                <div>
                                    <h3>¿Cómo usar la calculadora?</h3>
                                    <h5>Aprendé a calcular la porción perfecta.</h5>
                                </div>
                                <button type="button" className="enfermedad-modal-close" onClick={handleCloseHelp}><X size={22} /></button>
                            </div>
                            <div className="enfermedad-modal-body">
                                <p style={{ color: '#374151', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                                    Esta herramienta utiliza la fórmula veterinaria estándar (RER y DER) para saber exactamente cuántas calorías necesita tu mascota al día y convertirlas a gramos de alimento.
                                </p>
                                <ul style={{ color: '#374151', fontSize: 14, lineHeight: 1.6, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8, margin: 0 }}>
                                    <li><strong>Peso:</strong> Ingresá el peso actual (si ya está en el perfil, se carga solo).</li>
                                    <li><strong>Actividad:</strong> Un cachorro come mucho más que un adulto castrado.</li>
                                    <li><strong>Calorías:</strong> Mirá la bolsa de comida. Generalmente dice algo como "3.500 kcal/kg" en la parte de atrás (Energía Metabólica).</li>
                                </ul>
                                <div style={{ background: '#f0fdf4', border: '1px solid #dcfce7', padding: 12, borderRadius: 8, marginTop: 8 }}>
                                    <p style={{ color: '#16a34a', fontSize: 13, margin: 0, fontWeight: 500 }}>
                                        💡 <strong>Tip:</strong> Si cambiás de alimento, recordá recalcular la ración, ya que las calorías varían entre marcas.
                                    </p>
                                </div>
                            </div>
                            <div className="enfermedad-modal-actions" style={{ padding: '0 20px 20px' }}>
                                <button type="button" className="enfermedad-btn enfermedad-btn-primary" onClick={handleCloseHelp}>
                                    ¡Entendido!
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};