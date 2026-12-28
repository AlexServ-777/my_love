import type { Cita } from "@/lib/citas-repository";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-BO", { dateStyle: "medium", timeStyle: "short" }).format(new Date(`${value}Z`));
}

export default function CitasDashboard({ citas }: { citas: Cita[] }) {
  return <main className="admin-page"><div className="stars" aria-hidden="true" /><section className="admin-shell">
    <header className="admin-header"><div><p className="eyebrow">PANEL PRIVADO</p><h1>Las citas<br /><em>guardadas</em></h1></div><div className="admin-count"><span>{citas.length}</span> {citas.length === 1 ? "cita" : "citas"}<small>registradas</small></div></header>
    {citas.length === 0 ? <div className="admin-empty"><span>💌</span><h2>Aún no hay citas</h2><p>Cuando alguien elija su plan y regalo, aparecerá aquí como una nueva historia por comenzar.</p></div> : <div className="citas-list">{citas.map((cita) => <article className="cita-item" key={cita.id}><div className="cita-avatar">{cita.nombre.slice(0, 1).toUpperCase()}</div><div className="cita-main"><p className="cita-name">{cita.nombre}</p><p className="cita-date">{formatDate(cita.creadaEn)}</p></div><div className="cita-choice"><span>PLAN</span><strong>{cita.plan}</strong></div><div className="cita-choice"><span>REGALO</span><strong>{cita.regalo}</strong></div></article>)}</div>}
  </section></main>;
}
