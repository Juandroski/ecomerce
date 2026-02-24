import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { themes, type ThemeName, type ThemeConfig } from "@/config/theme";

interface ThemeState {
  currentTheme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  getThemeConfig: () => ThemeConfig;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      currentTheme: "modernTech",

      setTheme: (themeName: ThemeName) => {
        set({ currentTheme: themeName });
        // Aplicar las variables CSS al DOM
        applyThemeToDOM(themes[themeName]);
      },

      getThemeConfig: () => {
        const { currentTheme } = get();
        return themes[currentTheme];
      },
    }),
    {
      name: "theme-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

/**
 * Aplica las variables CSS del tema al documento
 */
function applyThemeToDOM(theme: ThemeConfig): void {
  if (typeof window === "undefined") return;

  const root = document.documentElement;

  // Aplicar colores
  Object.entries(theme.colors).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });

  // Aplicar border radius
  Object.entries(theme.radius).forEach(([key, value]) => {
    root.style.setProperty(`--radius-${key}`, value);
  });

  // Aplicar spacing
  Object.entries(theme.spacing).forEach(([key, value]) => {
    root.style.setProperty(`--spacing-${key}`, value);
  });

  // Aplicar tipografía (fuentes)
  root.style.setProperty("--font-sans", theme.typography.fontFamily.sans);
  root.style.setProperty("--font-serif", theme.typography.fontFamily.serif);
  root.style.setProperty("--font-mono", theme.typography.fontFamily.mono);
}

/**
 * Hook para inicializar el tema al cargar la página
 */
export function useInitializeTheme(): void {
  if (typeof window === "undefined") return;

  const { currentTheme } = useThemeStore.getState();
  applyThemeToDOM(themes[currentTheme]);
}
