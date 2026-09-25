import { useLoveStore } from "../store";

export default function ModalSuccessAlex({ onClose }: { onClose: () => void }) {
    const { changeScreen } = useLoveStore()
    const handleOk = () => {
        window.open(
            'https://wa.me/' + process.env.NEXT_PUBLIC_wa,
            '_blank',
            'noopener,noreferrer'
        );
        onClose();
        changeScreen("success");
    }

    return (
        <div className="h-screen w-screen
        flex justify-center items-center
         bg-black/60 backdrop-blur-[10PX] fixed z-999 top-0 left-0"
            onClick={onClose}>
            <section onClick={(e) => e.stopPropagation()}
                className="flex flex-col gap-5">
                <h1 className="bi bi-chat-heart"></h1>
                <span>Mandame un whatsapp de que quisieras ir a comer 😋.</span>

                <button onClick={handleOk} className="
                yes-button space-x-1
                !text-emerald-500">
                    <i className="bi bi-whatsapp" />
                    <span>WhatsApp</span>
                </button>
            </section>
        </div>
    )
}