"use client";

import { useState } from "react";
import { useThemeStore } from "@/lib/stores/theme-store";
import type { ThemeName } from "@/config/theme";

export function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentTheme, setTheme } = useThemeStore();

  const themes: Array<{
    id: ThemeName;
    name: string;
    description: string;
    colors: string[];
    icon: string;
  }> = [
    {
      id: "modernTech",
      name: "Modern Tech",
      description: "Azul/Tecnología",
      colors: ["#1a1f36", "#4A9FFF", "#F6F8FC"],
      icon: "💻",
    },
    {
      id: "luxuryFashion",
      name: "Luxury Fashion",
      description: "Negro/Dorado",
      colors: ["#171717", "#FFD700", "#FFFFFF"],
      icon: "👑",
    },
    {
      id: "ecoNatural",
      name: "Eco Natural",
      description: "Verde/Natural",
      colors: ["#2D8659", "#E5C9A6", "#FAF7F5"],
      icon: "🌿",
    },
    {
      id: "vibrantStreet",
      name: "Vibrant Street",
      description: "Colorido/Urbano",
      colors: ["#8000FF", "#FF0080", "#00FFA3"],
      icon: "🎨",
    },
  ];

  const handleThemeChange = (themeId: ThemeName) => {
    setTheme(themeId);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Botón para abrir el selector */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        aria-label="Cambiar tema"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
          />
        </svg>
        <span className="hidden sm:inline">Tema</span>
      </button>

      {/* Dropdown con los temas */}
      {isOpen && (
        <>
          {/* Overlay para cerrar al hacer click fuera */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Panel de temas */}
          <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-lg border border-border bg-popover p-4 shadow-xl">
            <h3 className="mb-3 text-sm font-semibold text-popover-foreground">
              Selecciona un tema
            </h3>

            <div className="space-y-2">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => handleThemeChange(theme.id)}
                  className={`group relative w-full rounded-lg border-2 p-3 text-left transition-all hover:scale-[1.02] ${
                    currentTheme === theme.id
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Icono del tema */}
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-muted text-2xl">
                      {theme.icon}
                    </div>

                    {/* Info del tema */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-card-foreground">
                          {theme.name}
                        </h4>
                        {currentTheme === theme.id && (
                          <svg
                            className="h-4 w-4 text-primary"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {theme.description}
                      </p>
                    </div>

                    {/* Paleta de colores */}
                    <div className="flex gap-1">
                      {theme.colors.map((color, idx) => (
                        <div
                          key={idx}
                          className="h-6 w-6 rounded-full border border-border"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-3 border-t border-border pt-3">
              <p className="text-xs text-muted-foreground">
                Los cambios se aplican inmediatamente y se guardan
                automáticamente.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
