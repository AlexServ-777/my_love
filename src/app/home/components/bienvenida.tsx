
export default function Bienvenida({ nextPage }: { nextPage: () => void }) {
    return (
        <div>
            <h1>Alex te envio una invitacion</h1>
            <br />
            <h1 className="text-red-600"><i className="bi bi-heart-fill" /></h1>
            <br />
            <button onClick={nextPage}
                className="yes-button px-5">
                Ver invitacion
            </button>
        </div>
    );
}