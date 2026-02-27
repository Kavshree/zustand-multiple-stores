import { create } from "zustand";

export const useMyStore = create((set) => ({
    puppies: 0,
    setPuppies: () => set(state => ({
        puppies: state.puppies + 1
    }))
}))
