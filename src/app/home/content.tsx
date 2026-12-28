
"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLoveStore } from "./store";
import Payment from "./components/payment";
import Bienvenida from "./components/bienvenida";
import PlansCita from "./components/plans";


const steps = [
  "validando que seas real...",
  "generando plan de cita...",
  "relajando la situacion...",
  "activando protocolo gatos 🐈",
  "confirmando que estes feliz..."];

const messagesClicks = [
  "No te preocupes, no hay respuesta incorrecta",
  "Upss, No es posible eso.",
  "En serio?",
  "No es opcional.",
  "Ultima Oportunidad!",
];

export default function Cita() {
  const { screen, changeScreen } = useLoveStore();
  const name_love = atob(useSearchParams()?.get('content') ?? '');
  const [mssgClick, setMssgClick] = useState(0);
  const [progress, setProgress] = useState(0);
  const [noPosition, setNoPosition] = useState(100);

  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = async () => {
    await audioRef.current?.play();
    setPlaying(true);
    changeScreen('question');
  };

  const reloadBtn = () => {
    changeScreen("start");
    setMssgClick(0);
    setNoPosition(100);
  }
  useEffect(() => {
    if (screen !== "processing") return;
    const timer = window.setInterval(() => setProgress((current) => {
      if (current >= steps.length) { window.clearInterval(timer); window.setTimeout(() => changeScreen("payment"), 450); return current; }
      return current + 1;
    }), 750);
    return () => window.clearInterval(timer);
  }, [screen]);

  const dodgeNo = () => {
    setNoPosition(noPosition - 20);
    setMssgClick(mssgClick + 1);
  }
  const acceptDate = () => { setProgress(0); changeScreen("processing"); };

  return <main className="date-app">
    <audio ref={audioRef} src={'/comenzar_de_nuevo.mp3'} className="hidden" />
    <div className="stars" aria-hidden="true" />
    <p className="eyebrow">INVITACIÓN ESPECIAL</p>
    <section className={`card ${screen}`} aria-live="polite">
      {screen === 'start' &&
        <>
          <Bienvenida nextPage={play} />
        </>}
      {screen === "question" && <>
        <div className="cats" aria-hidden="true">
          <span className="cat cat-left">🐈</span><span className="sparkle one">✦</span>
          <span className="cat cat-right">🐱</span><span className="sparkle two">✦</span>
        </div>
        <h1 className="text-fuchsia-600">
          {name_love}
        </h1>
        <h1>¿Quieres<br />una cita?</h1>
        <p className="subtitle">Solo puedes responder 1 vez</p>
        <div className="actions">
          <button className="yes-button select-none" onClick={acceptDate}>
            Sí, quiero <span>♡</span>
          </button>

          <button
            className={`no-button select-none transform`} onClick={dodgeNo}
            style={{ transform: `scale(${noPosition}%)` }}>
            No, gracias
          </button>
        </div>
        <p className="text-sm my-5">{messagesClicks[mssgClick]}</p>
      </>}
      {screen === "processing" && <>
        <div className="loading-cat" aria-hidden="true">🐱</div><div className="orbit" aria-hidden="true" />
        <h2>Procesando...</h2><p className="subtitle">un segundo, esto es importante</p>
        <div className="checklist">
          {steps.map((step, index) => <div className={index < progress ? "checked !text-emerald-500" : ""} key={step}>
            <span className={index < progress ? "checked !text-emerald-500" : "text-white"}>{index < progress ? "✓" : "·"}</span>{step}</div>)}
        </div>
      </>}
      {screen === "payment" && <>
        <Payment nextPage={() => changeScreen('plans')} />
      </>}
      {screen === "plans" && <PlansCita nextPage={() => changeScreen("success")} />}
      {screen === "success" && <>
        <div className="celebration" aria-hidden="true">
          🐱 <span>♡</span> 🐈
        </div>
        <h2>Es una cita!</h2>
        <p className="subtitle success-copy">
          Si me aceptaste la cita, puedes cerrar esta pagina 😄.
          <br />
          Si la rechazaste entonces fuiste infectada por un virus de troya, o troyano(practicamente boliviano), perdon pero no me dejaste otra opcion.
          <br />
          Na mentira 😜
          <br />
          Si tienes alguna duda, escribeme 🤙
        </p>
        <button className="yes-button p-1" onClick={reloadBtn}>
          Volver a empezar (Por si cambiaste de opinion.)<span>↻</span>
        </button>
      </>}
    </section>
    <footer>hecho con cariño, especialmente para ti {name_love}.</footer>
  </main>
}
