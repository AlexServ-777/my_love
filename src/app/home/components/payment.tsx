import { useState } from "react";
import ModalNegatePayment from "./modalNegatePayment";
import ModalSuccessAlex from "./modalSuccessAlex";

export default function Payment() {
    const [showModal, setShowModal] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const handlePay = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setShowModal(true);
    }
    const handleSuccess = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setShowSuccess(true);
    }
    return (
        <div>
            <div className="lock" aria-hidden="true">🔒</div>
            <h2 className="payment-title">Desbloquea los detalles</h2>
            <p className="subtitle payment-subtitle">el plan de cita está casi listo</p>
            <div>
                <div className="price-row"><span>Plan de cita</span><strong>$199.99</strong></div>
                <ul className="details"><li><span>✓</span>Lugar y hora exacta</li><li><span>✓</span>Outfit recomendado</li><li><span>✓</span>Playlist para el camino</li><li><span>✓</span>Una sorpresa especial</li></ul>
                <form className="payment-form">
                    <label>NÚMERO DE TARJETA
                        <input inputMode="numeric" placeholder="1234  5678  9012  3456" />
                    </label>
                    <div>
                        <label>VENCIMIENTO
                            <input placeholder="MM / AA" />
                        </label>
                        <label>CVV
                            <input inputMode="numeric" placeholder="•••" />
                        </label>
                    </div>
                    <label>NOMBRE DEL TITULAR
                        <input placeholder="Como aparece en la tarjeta" />
                    </label>
                    <button className="yes-button" type="button"
                        onClick={handlePay}>
                        Pagar $199.99 <span>♡</span>
                    </button>
                    <button className="yes-button"
                        type="button"
                        onClick={handleSuccess}>
                        Que el Alex pague todo xd 🫡.
                    </button>
                </form>
                <p className="secure">🔒 Pago seguro · datos protegidos</p>
            </div>
            {showModal &&
                <ModalNegatePayment onClose={() => setShowModal(false)} />}
            {showSuccess &&
                <ModalSuccessAlex onClose={() => setShowSuccess(false)} />}
        </div>
    )
}