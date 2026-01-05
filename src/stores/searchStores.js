import { create } from "zustand";

export const useSearchStore = create((set, get) => ({
  searchTerm: "",
  setSearchTerm: (v) => {
    const next = (v ?? "").trim();
    const prev = (get().searchTerm ?? "").trim();
    if (prev === next) return;          
    set({ searchTerm: next });
  },
}));
