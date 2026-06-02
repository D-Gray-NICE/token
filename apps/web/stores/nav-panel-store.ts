import { create } from "zustand";

type NavPanelStore = {
  collapsed: boolean;
  collapse: () => void;
  expand: () => void;
  toggle: () => void;
};

export const useNavPanelStore = create<NavPanelStore>((set) => ({
  collapsed: false,
  collapse: () => set({ collapsed: true }),
  expand: () => set({ collapsed: false }),
  toggle: () => set((state) => ({ collapsed: !state.collapsed })),
}));
