import { create } from "zustand";

type Screen = "start" | "question" | "processing" | "payment" | 'plans' | "success";

interface store {
    screen: Screen,
    changeScreen: (screen: Screen) => void
}
export const useLoveStore = create<store>((set) => ({
    screen: 'start',
    changeScreen: (screen) => set({ screen })
}))