"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/lib/stores/theme-store";
import { themes } from "@/config/theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const currentTheme = useThemeStore((state) => state.currentTheme);

  useEffect(() => {
    // Aplicar el tema al cargar la página
    const theme = themes[currentTheme];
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

    // Aplicar tipografía
    root.style.setProperty("--font-sans", theme.typography.fontFamily.sans);
    root.style.setProperty("--font-serif", theme.typography.fontFamily.serif);
    root.style.setProperty("--font-mono", theme.typography.fontFamily.mono);
  }, [currentTheme]);

  return <>{children}</>;
}
