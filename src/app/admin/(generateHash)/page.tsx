"use client";
import { encrypt } from "@/utils/hashText";
import { useState } from "react";
import { useForm } from "react-hook-form"

type form = {
    text: string;
}
export default function PageHashText() {
    const { handleSubmit, register } = useForm<form>();
    const [textHashed, setTextHashed] = useState('');
    const encriptText = (data: form) => {
        const url = process.env.NEXT_PUBLIC_domain;
        const hashed = btoa(data.text);
        const url_share = `${url}/home?content=${hashed}`
        setTextHashed(url_share);
    }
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
                                onClick={() => navigator.clipboard.writeText(textHashed)}>📄</button>
                        </div>
                        :
                        <span key={2}>Resultado Aca:</span>
                    }
                </div>
            </section>
        </div>
    )
}