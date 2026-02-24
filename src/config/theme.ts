/**
 * Theme Configuration System
 * =========================
 *
 * Este archivo define el sistema de temas para el e-commerce.
 * Para crear una tienda para un nuevo cliente, simplemente:
 * 1. Copia un preset existente o crea uno nuevo
 * 2. Modifica los valores de colores, tipografía, etc.
 * 3. Cambia ACTIVE_THEME al nombre de tu nuevo tema
 *
 * El sistema generará automáticamente las variables CSS necesarias.
 */

// ============================================================================
// TIPOS DE CONFIGURACIÓN
// ============================================================================

export interface ThemeColors {
  // Colores de marca
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  accent: string;
  "accent-foreground": string;

  // Colores de fondo
  background: string;
  foreground: string;
  muted: string;
  "muted-foreground": string;

  // Colores de UI
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;

  // Colores de borde y separadores
  border: string;
  input: string;
  ring: string;

  // Colores de estado
  destructive: string;
  "destructive-foreground": string;
  success: string;
  "success-foreground": string;
  warning: string;
  "warning-foreground": string;
  info: string;
  "info-foreground": string;
}

export interface ThemeTypography {
  // Familias de fuente
  fontFamily: {
    sans: string;
    serif: string;
    mono: string;
  };

  // Tamaños de fuente
  fontSize: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    "2xl": string;
    "3xl": string;
    "4xl": string;
    "5xl": string;
  };

  // Pesos de fuente
  fontWeight: {
    normal: string;
    medium: string;
    semibold: string;
    bold: string;
  };
}

export interface ThemeSpacing {
  // Espaciado base
  containerPadding: string;
  sectionSpacing: string;
  cardPadding: string;
  buttonPadding: string;
}

export interface ThemeBorderRadius {
  sm: string;
  md: string;
  lg: string;
  xl: string;
  "2xl": string;
  full: string;
}

export interface ThemeConfig {
  name: string;
  colors: ThemeColors;
  typography: ThemeTypography;
  spacing: ThemeSpacing;
  radius: ThemeBorderRadius;
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

// ============================================================================
// PRESETS DE TEMAS
// ============================================================================

/**
 * TEMA: Modern Tech Store (Azul/Tecnología)
 * Ideal para: Electrónica, software, tech products
 */
const modernTechTheme: ThemeConfig = {
  name: "Modern Tech",
  colors: {
    primary: "222 47% 11%",
    "primary-foreground": "210 40% 98%",
    secondary: "210 40% 96%",
    "secondary-foreground": "222 47% 11%",
    accent: "217 91% 60%",
    "accent-foreground": "210 40% 98%",

    background: "0 0% 100%",
    foreground: "222 47% 11%",
    muted: "210 40% 96%",
    "muted-foreground": "215 16% 47%",

    card: "0 0% 100%",
    "card-foreground": "222 47% 11%",
    popover: "0 0% 100%",
    "popover-foreground": "222 47% 11%",

    border: "214 32% 91%",
    input: "214 32% 91%",
    ring: "217 91% 60%",

    destructive: "0 84% 60%",
    "destructive-foreground": "210 40% 98%",
    success: "142 71% 45%",
    "success-foreground": "210 40% 98%",
    warning: "38 92% 50%",
    "warning-foreground": "222 47% 11%",
    info: "199 89% 48%",
    "info-foreground": "210 40% 98%",
  },
  typography: {
    fontFamily: {
      sans: "Inter, system-ui, -apple-system, sans-serif",
      serif: "Georgia, serif",
      mono: "Fira Code, monospace",
    },
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem",
    },
    fontWeight: {
      normal: "400",
      medium: "500",
      semibold: "600",
      bold: "700",
    },
  },
  spacing: {
    containerPadding: "1rem",
    sectionSpacing: "4rem",
    cardPadding: "1.5rem",
    buttonPadding: "0.75rem 1.5rem",
  },
  radius: {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    "2xl": "1.5rem",
    full: "9999px",
  },
  shadows: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
  },
};

/**
 * TEMA: Luxury Fashion (Negro/Dorado)
 * Ideal para: Moda de lujo, joyería, productos premium
 */
const luxuryFashionTheme: ThemeConfig = {
  name: "Luxury Fashion",
  colors: {
    primary: "0 0% 9%",
    "primary-foreground": "0 0% 98%",
    secondary: "45 100% 51%",
    "secondary-foreground": "0 0% 9%",
    accent: "45 100% 51%",
    "accent-foreground": "0 0% 9%",

    background: "0 0% 100%",
    foreground: "0 0% 9%",
    muted: "0 0% 96%",
    "muted-foreground": "0 0% 45%",

    card: "0 0% 100%",
    "card-foreground": "0 0% 9%",
    popover: "0 0% 100%",
    "popover-foreground": "0 0% 9%",

    border: "0 0% 90%",
    input: "0 0% 90%",
    ring: "45 100% 51%",

    destructive: "0 72% 51%",
    "destructive-foreground": "0 0% 98%",
    success: "142 71% 45%",
    "success-foreground": "0 0% 98%",
    warning: "38 92% 50%",
    "warning-foreground": "0 0% 9%",
    info: "199 89% 48%",
    "info-foreground": "0 0% 98%",
  },
  typography: {
    fontFamily: {
      sans: "Playfair Display, serif",
      serif: "Playfair Display, serif",
      mono: "monospace",
    },
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "2rem",
      "4xl": "2.5rem",
      "5xl": "3.5rem",
    },
    fontWeight: {
      normal: "300",
      medium: "400",
      semibold: "600",
      bold: "700",
    },
  },
  spacing: {
    containerPadding: "2rem",
    sectionSpacing: "6rem",
    cardPadding: "2rem",
    buttonPadding: "1rem 2rem",
  },
  radius: {
    sm: "0",
    md: "0",
    lg: "0.25rem",
    xl: "0.5rem",
    "2xl": "0.75rem",
    full: "9999px",
  },
  shadows: {
    sm: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.15)",
    lg: "0 10px 20px -5px rgb(0 0 0 / 0.2)",
    xl: "0 20px 30px -8px rgb(0 0 0 / 0.25)",
  },
};

/**
 * TEMA: Eco Natural (Verde/Terrosos)
 * Ideal para: Productos orgánicos, eco-friendly, wellness
 */
const ecoNaturalTheme: ThemeConfig = {
  name: "Eco Natural",
  colors: {
    primary: "142 76% 36%",
    "primary-foreground": "0 0% 98%",
    secondary: "32 78% 70%",
    "secondary-foreground": "142 76% 16%",
    accent: "142 71% 45%",
    "accent-foreground": "0 0% 98%",

    background: "30 20% 98%",
    foreground: "142 76% 16%",
    muted: "30 20% 92%",
    "muted-foreground": "142 20% 40%",

    card: "0 0% 100%",
    "card-foreground": "142 76% 16%",
    popover: "0 0% 100%",
    "popover-foreground": "142 76% 16%",

    border: "30 20% 88%",
    input: "30 20% 88%",
    ring: "142 71% 45%",

    destructive: "0 72% 51%",
    "destructive-foreground": "0 0% 98%",
    success: "142 71% 45%",
    "success-foreground": "0 0% 98%",
    warning: "38 92% 50%",
    "warning-foreground": "142 76% 16%",
    info: "199 89% 48%",
    "info-foreground": "0 0% 98%",
  },
  typography: {
    fontFamily: {
      sans: "Quicksand, system-ui, sans-serif",
      serif: "Lora, serif",
      mono: "monospace",
    },
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem",
    },
    fontWeight: {
      normal: "400",
      medium: "500",
      semibold: "600",
      bold: "700",
    },
  },
  spacing: {
    containerPadding: "1.5rem",
    sectionSpacing: "5rem",
    cardPadding: "2rem",
    buttonPadding: "0.875rem 1.75rem",
  },
  radius: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.5rem",
    "2xl": "2rem",
    full: "9999px",
  },
  shadows: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.08)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
  },
};

/**
 * TEMA: Vibrant Street (Colorido/Urbano)
 * Ideal para: Streetwear, productos juveniles, arte
 */
const vibrantStreetTheme: ThemeConfig = {
  name: "Vibrant Street",
  colors: {
    primary: "280 100% 50%",
    "primary-foreground": "0 0% 100%",
    secondary: "340 100% 50%",
    "secondary-foreground": "0 0% 100%",
    accent: "160 100% 45%",
    "accent-foreground": "0 0% 9%",

    background: "0 0% 100%",
    foreground: "0 0% 9%",
    muted: "270 20% 96%",
    "muted-foreground": "0 0% 40%",

    card: "0 0% 100%",
    "card-foreground": "0 0% 9%",
    popover: "0 0% 100%",
    "popover-foreground": "0 0% 9%",

    border: "270 20% 90%",
    input: "270 20% 90%",
    ring: "280 100% 50%",

    destructive: "0 84% 60%",
    "destructive-foreground": "0 0% 98%",
    success: "142 71% 45%",
    "success-foreground": "0 0% 98%",
    warning: "38 92% 50%",
    "warning-foreground": "0 0% 9%",
    info: "199 89% 48%",
    "info-foreground": "0 0% 98%",
  },
  typography: {
    fontFamily: {
      sans: "Poppins, system-ui, sans-serif",
      serif: "serif",
      mono: "monospace",
    },
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.375rem",
      "2xl": "1.75rem",
      "3xl": "2.25rem",
      "4xl": "3rem",
      "5xl": "4rem",
    },
    fontWeight: {
      normal: "400",
      medium: "600",
      semibold: "700",
      bold: "800",
    },
  },
  spacing: {
    containerPadding: "1rem",
    sectionSpacing: "4rem",
    cardPadding: "1.5rem",
    buttonPadding: "1rem 2rem",
  },
  radius: {
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    "2xl": "2.5rem",
    full: "9999px",
  },
  shadows: {
    sm: "0 2px 4px 0 rgb(0 0 0 / 0.1)",
    md: "0 6px 12px -2px rgb(0 0 0 / 0.15)",
    lg: "0 12px 24px -4px rgb(0 0 0 / 0.2)",
    xl: "0 24px 48px -8px rgb(0 0 0 / 0.25)",
  },
};

// ============================================================================
// CONFIGURACIÓN ACTIVA
// ============================================================================

/**
 * CAMBIA ESTE VALOR PARA ACTIVAR UN TEMA DIFERENTE
 *
 * Temas disponibles:
 * - modernTechTheme (Azul/Tecnología)
 * - luxuryFashionTheme (Negro/Dorado)
 * - ecoNaturalTheme (Verde/Natural)
 * - vibrantStreetTheme (Colorido/Urbano)
 */
export const ACTIVE_THEME = modernTechTheme;

// ============================================================================
// EXPORTS
// ============================================================================

export const themes = {
  modernTech: modernTechTheme,
  luxuryFashion: luxuryFashionTheme,
  ecoNatural: ecoNaturalTheme,
  vibrantStreet: vibrantStreetTheme,
} as const;

export type ThemeName = keyof typeof themes;

/**
 * Función helper para generar variables CSS a partir del tema activo
 * Formato compatible con Tailwind v4
 */
export function generateCSSVariables(theme: ThemeConfig): string {
  const cssVars: string[] = [];

  // Colores (formato HSL sin hsl())
  Object.entries(theme.colors).forEach(([key, value]) => {
    cssVars.push(`    --${key}: ${value};`);
  });

  cssVars.push("");

  // Border radius
  Object.entries(theme.radius).forEach(([key, value]) => {
    cssVars.push(`    --radius-${key}: ${value};`);
  });

  cssVars.push("");

  // Spacing
  Object.entries(theme.spacing).forEach(([key, value]) => {
    cssVars.push(`    --spacing-${key}: ${value};`);
  });

  return cssVars.join("\n");
}

/**
 * Función para generar el bloque completo de CSS para globals.css
 * Compatible con Tailwind v4
 */
export function generateGlobalCSS(theme: ThemeConfig): string {
  const lines: string[] = [];

  lines.push("  :root {");
  lines.push(`    /* Theme: ${theme.name} */`);
  lines.push("");
  lines.push("    /* Colores (HSL) */");

  // Colores principales
  const colorGroups = [
    ["primary", "primary-foreground"],
    ["secondary", "secondary-foreground"],
    ["accent", "accent-foreground"],
    ["background", "foreground"],
    ["muted", "muted-foreground"],
    ["card", "card-foreground"],
    ["popover", "popover-foreground"],
    ["border", "input", "ring"],
    ["destructive", "destructive-foreground"],
    ["success", "success-foreground"],
    ["warning", "warning-foreground"],
    ["info", "info-foreground"],
  ];

  colorGroups.forEach((group) => {
    group.forEach((key) => {
      if (theme.colors[key as keyof ThemeColors]) {
        lines.push(`    --${key}: ${theme.colors[key as keyof ThemeColors]};`);
      }
    });
    lines.push("");
  });

  lines.push("    /* Border Radius */");
  Object.entries(theme.radius).forEach(([key, value]) => {
    lines.push(`    --radius-${key}: ${value};`);
  });

  lines.push("");
  lines.push("    /* Spacing */");
  Object.entries(theme.spacing).forEach(([key, value]) => {
    lines.push(`    --spacing-${key}: ${value};`);
  });

  lines.push("  }");

  return lines.join("\n");
}

/**
 * Imprime las variables CSS en consola para copiar fácilmente
 * Útil para desarrollo
 */
export function printThemeVariables(theme: ThemeConfig): void {
  console.log("\n========================================");
  console.log(`VARIABLES CSS - ${theme.name}`);
  console.log("========================================\n");
  console.log("Copia esto en src/app/globals.css dentro del :root:\n");
  console.log(generateGlobalCSS(theme));
  console.log("\n========================================\n");
}
