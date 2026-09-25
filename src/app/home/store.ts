import { create } from "zustand";

type Screen = "question" | "processing" | "payment" | "success";

interface store {
    screen: Screen,
    changeScreen: (screen: Screen) => void
}
export const useLoveStore = create<store>((set) => ({
    screen: 'question',
    changeScreen: (screen) => set({ screen })
}))