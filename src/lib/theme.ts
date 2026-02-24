/**
 * Theme Utilities
 * ===============
 *
 * Funciones helper para trabajar con el sistema de temas
 */

import { ACTIVE_THEME, type ThemeConfig } from "@/config/theme";

/**
 * Obtiene el tema activo actual
 */
export function getActiveTheme(): ThemeConfig {
  return ACTIVE_THEME;
}

/**
 * Genera variables CSS como objeto para uso en estilos inline
 *
 * @example
 * const vars = getThemeVariables();
 * <div style={vars}>...</div>
 */
export function getThemeVariables(): Record<string, string> {
  const theme = getActiveTheme();
  const vars: Record<string, string> = {};

  // Colores
  Object.entries(theme.colors).forEach(([key, value]) => {
    vars[`--${key}`] = value;
  });

  // Border radius
  Object.entries(theme.radius).forEach(([key, value]) => {
    vars[`--radius-${key}`] = value;
  });

  // Typography
  Object.entries(theme.typography.fontSize).forEach(([key, value]) => {
    vars[`--font-size-${key}`] = value;
  });

  Object.entries(theme.typography.fontWeight).forEach(([key, value]) => {
    vars[`--font-weight-${key}`] = value;
  });

  // Spacing
  Object.entries(theme.spacing).forEach(([key, value]) => {
    vars[`--spacing-${key}`] = value;
  });

  // Font families
  vars["--font-sans"] = theme.typography.fontFamily.sans;
  vars["--font-serif"] = theme.typography.fontFamily.serif;
  vars["--font-mono"] = theme.typography.fontFamily.mono;

  return vars;
}

/**
 * Helper para combinar clases CSS (wrapper alrededor de cn de utils)
 */
export { cn } from "./utils";

/**
 * Obtiene un color específico del tema activo
 *
 * @example
 * const primary = getThemeColor('primary');
 */
export function getThemeColor(colorKey: keyof ThemeConfig["colors"]): string {
  return ACTIVE_THEME.colors[colorKey];
}

/**
 * Obtiene el nombre del tema activo
 */
export function getThemeName(): string {
  return ACTIVE_THEME.name;
}
