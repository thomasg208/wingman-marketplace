import { create } from 'zustand';
import type { Mode, Service } from '../visionTypes';
import marketplaceBg from '../assets/images/backgrounds/hero-experience-banner.jpg';

interface VisionState {
  mode: Mode;
  subMode: string | null;
  activeBackdrop: string;
  selectedService: Service | null;
  isPanelOpen: boolean;
  panelPosition: { x: number; y: number };
  isDragging: boolean;
  privacySettings: {
    ghostMode: boolean;
    incognito: boolean;
    presence: 'public' | 'circle' | 'private';
  };
  setMode: (mode: Mode) => void;
  setSubMode: (sub: string | null) => void;
  setActiveBackdrop: (url: string) => void;
  openService: (service: Service) => void;
  closeService: () => void;
  updatePanelPosition: (pos: { x: number; y: number }) => void;
  setDragging: (drag: boolean) => void;
  updatePrivacy: (settings: Partial<VisionState['privacySettings']>) => void;
}

export const useVisionStore = create<VisionState>((set) => ({
  mode: 'marketplace',
  subMode: null,
  activeBackdrop: marketplaceBg,
  selectedService: null,
  isPanelOpen: false,
  panelPosition: { x: 0, y: 0 },
  isDragging: false,
  privacySettings: {
    ghostMode: false,
    incognito: false,
    presence: 'public'
  },
  setMode: (mode) => set({ mode, subMode: null, selectedService: null, isPanelOpen: false, panelPosition: { x: 0, y: 0 } }),
  setSubMode: (subMode) => set({ subMode }),
  setActiveBackdrop: (activeBackdrop) => set({ activeBackdrop }),
  openService: (service) => set({ selectedService: service, isPanelOpen: true, panelPosition: { x: 0, y: 0 } }),
  closeService: () => set({ isPanelOpen: false, selectedService: null, panelPosition: { x: 0, y: 0 }, isDragging: false }),
  updatePanelPosition: (panelPosition) => set({ panelPosition }),
  setDragging: (isDragging) => set({ isDragging }),
  updatePrivacy: (settings) => set((state) => ({ 
    privacySettings: { ...state.privacySettings, ...settings } 
  })),
}));
