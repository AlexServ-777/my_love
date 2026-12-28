"use client";
import { encrypt } from "@/utils/hashText";
import { useState } from "react";
import { useForm } from "react-hook-form"

type form = {
    text: string;
}
export default function PageHashText() {
    const { handleSubmit, register } = useForm<form>();
    const [textHashed, setTextHashed] = useState('xd');
    const [copyMessage, setCopyMessage] = useState('');
    const encriptText = (data: form) => {
        const url = process.env.NEXT_PUBLIC_domain;
        const hashed = btoa(data.text);
        const url_share = `${url}/home?content=${hashed}`
        setTextHashed(url_share);
        setCopyMessage('');
    }
    const copyLink = async () => {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(textHashed);
            } else {
                const textarea = document.createElement('textarea');
                textarea.value = textHashed;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                const copied = document.execCommand('copy');
                document.body.removeChild(textarea);
                if (!copied) throw new Error('Copy is unavailable');
            }
            setCopyMessage('¡Enlace copiado!');
        } catch {
            setCopyMessage('No se pudo copiar. Selecciona el enlace y cópialo manualmente.');
        }
    };
    return (
        <div className="flex justify-center items-center h-screen w-screen">
            <section className="bg-white/10 flex flex-col gap-5  rounded-2xl p-10">
                <h2 className="!text-2xl">Cifrado de url con texto</h2>
                <form className="flex gap-5" onSubmit={handleSubmit(encriptText)}>
                    <label>Texto a cifrar:</label>
                    <input className="border-2 border-amber-600 rounded-2xl px-3" type="text" {...register('text')} />
                    <button className="border-blue-500 border-2 p-2 rounded-2xl">ok</button>
                </form>
                <div key={'xd'}>
                    {textHashed
                        ?
                        <div className="flex gap-5 flex-col" key={1}>
                            <p>Texto generado:</p>
                            <textarea readOnly
                                value={textHashed} />
                            <button
                                type="button"
                                onClick={copyLink}>📄</button>
                            {copyMessage && <p role="status">{copyMessage}</p>}
                        </div>
                        :
                        <span key={2}>Resultado Aca:</span>
                    }
                </div>
            </section>
        </div>
    )
}
