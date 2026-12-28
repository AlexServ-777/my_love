export default function ModalNegatePayment(
    { onClose }: { onClose: () => void }
) {
    return (
        <div className="h-screen w-screen bg-black/60 backdrop-blur-[10PX] fixed z-999 top-0 left-0"
            onClick={onClose}>
            <section className="mx-auto flex min-h-full w-full max-w-md flex-col items-center justify-center px-6 text-center"
                onClick={(e) => e.stopPropagation()}>
                <div className="relative mb-6 text-6xl" aria-hidden="true">
                    <span className="drop-shadow-[0_0_18px_rgba(244,114,182,0.8)]">💌</span>
                    <span className="absolute -right-5 -top-2 text-2xl text-pink-300">♡</span>
                    <span className="absolute -bottom-2 -left-5 text-lg text-violet-300">✦</span>
                </div>
                <p className="mb-3 text-xs font-bold tracking-[0.24em] text-violet-200">MENSAJE DE ADVERTENCIA</p>
                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                    No puedo permitir eso.<br />Selecciona otra opción xfis.
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-6 text-violet-100/80">
                    Esta cita viene con una condición muy importante: que la aceptes con una sonrisa.
                    Lo demás lo resolvemos juntos. ✨
                </p>
                <div className="my-7 h-px w-24 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
                <p className="mb-6 text-xs italic text-pink-200">“Porque los mejores planes se disfrutan de a dos xd”</p>
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-violet-200/70 bg-gradient-to-r from-violet-300 via-fuchsia-200 to-pink-300 px-7 py-3 text-sm font-bold text-violet-950 shadow-[0_8px_28px_rgba(192,132,252,0.45)] transition hover:scale-105 hover:shadow-[0_10px_34px_rgba(244,114,182,0.55)]"
                >
                    Entendido, elijo otra opción ♡
                </button>
            </section>
        </div>
    )
}
