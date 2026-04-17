import { create } from 'zustand';

interface IntelligenceState {
  isIntelligenceOpen: boolean;
  setIntelligenceOpen: (open: boolean) => void;
  toggleIntelligence: () => void;
}

export const useIntelligenceStore = create<IntelligenceState>((set) => ({
  isIntelligenceOpen: false,
  setIntelligenceOpen: (open) => set({ isIntelligenceOpen: open }),
  toggleIntelligence: () => set((state) => ({ isIntelligenceOpen: !state.isIntelligenceOpen })),
}));
