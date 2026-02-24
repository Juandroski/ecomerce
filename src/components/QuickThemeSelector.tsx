"use client";

import { useThemeStore } from "@/lib/stores/theme-store";
import type { ThemeName } from "@/config/theme";

/**
 * Selector de temas compacto con botones rápidos
 * Versión alternativa más simple para mobile
 */
export function QuickThemeSelector() {
  const { currentTheme, setTheme } = useThemeStore();

  const themes: Array<{
    id: ThemeName;
    emoji: string;
    label: string;
    color: string;
  }> = [
    { id: "modernTech", emoji: "💻", label: "Tech", color: "#4A9FFF" },
    { id: "luxuryFashion", emoji: "👑", label: "Luxury", color: "#FFD700" },
    { id: "ecoNatural", emoji: "🌿", label: "Eco", color: "#2D8659" },
    { id: "vibrantStreet", emoji: "🎨", label: "Street", color: "#8000FF" },
  ];

  return (
    <div className="flex items-center gap-1 rounded-lg border border-border bg-background p-1">
      {themes.map((theme) => (
        <button
          key={theme.id}
          onClick={() => setTheme(theme.id)}
          className={`flex h-9 w-9 items-center justify-center rounded-md text-lg transition-all hover:scale-110 ${
            currentTheme === theme.id
              ? "bg-primary text-primary-foreground shadow-md"
              : "hover:bg-muted"
          }`}
          title={theme.label}
          aria-label={`Cambiar a tema ${theme.label}`}
        >
          {theme.emoji}
        </button>
      ))}
    </div>
  );
}
