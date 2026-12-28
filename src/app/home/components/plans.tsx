import { useState } from "react";
import { useSearchParams } from "next/navigation";

const plans = [
    'Cine',
    'Parque de las culturas',
    'Comer un poshito o algo rico',
    'Parque Pura pura',
    'Sugerir otro por wp xd',
    'Nc'
];
const regalos = [
    'Peluche (puede ser)',
    'Pestañas',
    'Carta de amor xd',
    'Sorpresa (puede variar la calidad)',
    'Nada (lo dudo asi que sera sorpresa)'
];
export default function PlansCita({ nextPage }: { nextPage: () => void }) {
    const content = useSearchParams()?.get("content") ?? "";
    const nameLove = content ? atob(content) : "xd";
    const [plan, setPlan] = useState(plans[0]);
    const [regalo, setRegalo] = useState(regalos[0]);
    const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");

    const saveCita = async () => {
        setStatus("saving");
        try {
            const response = await fetch("/api/citas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nombre: nameLove, plan, regalo }) });
            if (!response.ok) throw new Error("No se pudo guardar la cita");
            nextPage();
        } catch { setStatus("error"); }
    };

    return <div className="plans-card">
        <div className="plans-icon" aria-hidden="true">💌</div><p className="eyebrow">ÚLTIMO PASO</p>
        <h2>Diseñemos nuestra cita</h2>
        <p className="subtitle">Elige los detalles mi hermosha {nameLove}. Yo me encargo de que sea especial.</p>
        <label className="plan-field"><span>¿A dónde vamos?</span>
            <select value={plan} onChange={(event) => setPlan(event.target.value)}>
                {plans.map((option) =>
                    <option className="bg-purple-200 text-black" value={option} key={option}>
                        {option}
                    </option>
                )}
            </select>
        </label>
        <label className="plan-field"><span>¿Qué detalle te gustaría?</span>
            <select value={regalo} onChange={(event) => setRegalo(event.target.value)}>
                {regalos.map((option) =>
                    <option className="bg-purple-200 text-black" value={option} key={option}>
                        {option}
                    </option>
                )}
            </select></label>
        <div className="plan-summary"><span>✦</span><p><b>{plan}</b><br />con un detalle para recordarlo.</p></div>
        {status === "error" && <p className="plan-error">No pudimos guardar la cita. Inténtalo otra vez.</p>}
        <button type="button" className="yes-button" onClick={saveCita} disabled={status === "saving"}>{status === "saving" ? "Guardando nuestra cita..." : "Confirmar nuestra cita ♡"}</button>
    </div>;
}
