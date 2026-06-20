import { create } from "zustand";

export type Lang = "gr" | "en";

interface AppState {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Global normalized scroll progress 0..1 across the whole journey. */
  progress: number;
  setProgress: (p: number) => void;
  /** Whether the heavy WebGL experience is allowed (false => reduced motion / low power). */
  immersive: boolean;
  setImmersive: (v: boolean) => void;
  /** Blueprint index overlay open. */
  indexOpen: boolean;
  toggleIndex: () => void;
  /** Current scene id for the gauge label. */
  scene: string;
  setScene: (s: string) => void;
}

export const useApp = create<AppState>((set) => ({
  lang: "gr",
  setLang: (l) => set({ lang: l }),
  progress: 0,
  setProgress: (p) => set({ progress: p }),
  immersive: true,
  setImmersive: (v) => set({ immersive: v }),
  indexOpen: false,
  toggleIndex: () => set((s) => ({ indexOpen: !s.indexOpen })),
  scene: "Blueprint",
  setScene: (s) => set({ scene: s }),
}));
