# THEMING.md - Guía del Sistema de Temas

Esta guía explica cómo usar y personalizar el sistema de temas del e-commerce template.

## 📋 Índice

1. [Introducción](#introducción)
2. [Cambio Rápido de Tema](#cambio-rápido-de-tema)
3. [Temas Disponibles](#temas-disponibles)
4. [Crear un Tema Personalizado](#crear-un-tema-personalizado)
5. [Arquitectura del Sistema](#arquitectura-del-sistema)
6. [Uso en Componentes](#uso-en-componentes)
7. [Mejores Prácticas](#mejores-prácticas)

---

## 🎨 Introducción

Este template usa un **sistema de temas basado en CSS Variables** que permite cambiar completamente la apariencia de tu e-commerce editando un solo archivo.

### Características Principales

- ✅ **4 temas pre-configurados** listos para usar
- ✅ **Cambio instantáneo** - solo cambia una línea de código
- ✅ **Type-safe** - TypeScript valida toda la configuración
- ✅ **Integración con Tailwind** - usa clases normales de Tailwind
- ✅ **CSS Variables** - cambios en tiempo real sin recompilar

---

## 🚀 Cambio Rápido de Tema

### Paso 1: Abre el archivo de configuración

```bash
src/config/theme.ts
```

### Paso 2: Cambia ACTIVE_THEME

```typescript
// Busca esta línea (al final del archivo):
export const ACTIVE_THEME = modernTechTheme;

// Cámbiala por uno de estos:
export const ACTIVE_THEME = luxuryFashionTheme;  // Negro/Dorado
export const ACTIVE_THEME = ecoNaturalTheme;     // Verde/Natural
export const ACTIVE_THEME = vibrantStreetTheme;  // Colorido/Urbano
```

### Paso 3: Actualiza globals.css (Automático con script)

Por ahora, copia manualmente las variables del tema desde `theme.ts` a `globals.css`.

**Pronto**: Añadiremos un script que genera automáticamente el CSS.

### Paso 4: Reinicia el servidor

```bash
pnpm dev
```

¡Listo! Tu tienda ahora usa el nuevo tema.

---

## 🎨 Temas Disponibles

### 1. Modern Tech (Azul/Tecnología)
**Ideal para**: Electrónica, software, tech products

- **Colores primarios**: Azul oscuro y azul brillante
- **Tipografía**: Inter (sans-serif moderno)
- **Bordes**: Redondeados sutiles
- **Sensación**: Profesional, moderno, confiable

### 2. Luxury Fashion (Negro/Dorado)
**Ideal para**: Moda de lujo, joyería, productos premium

- **Colores primarios**: Negro y dorado
- **Tipografía**: Playfair Display (serif elegante)
- **Bordes**: Rectos y minimalistas
- **Sensación**: Elegante, premium, exclusivo

### 3. Eco Natural (Verde/Terrosos)
**Ideal para**: Productos orgánicos, eco-friendly, wellness

- **Colores primarios**: Verde natural y tonos tierra
- **Tipografía**: Quicksand (redondeada y amigable)
- **Bordes**: Muy redondeados
- **Sensación**: Natural, cálido, sostenible

### 4. Vibrant Street (Colorido/Urbano)
**Ideal para**: Streetwear, productos juveniles, arte

- **Colores primarios**: Morado, rosa, verde neón
- **Tipografía**: Poppins (bold y moderna)
- **Bordes**: Muy redondeados
- **Sensación**: Energético, joven, atrevido

---

## 🛠️ Crear un Tema Personalizado

### Paso 1: Define tu tema en theme.ts

```typescript
const miTemaPersonalizado: ThemeConfig = {
  name: "Mi Marca",
  colors: {
    // Colores de marca (usa formato HSL)
    primary: "220 90% 56%",              // Azul de tu marca
    "primary-foreground": "0 0% 100%",   // Texto sobre primario (blanco)
    secondary: "280 80% 60%",            // Color secundario
    "secondary-foreground": "0 0% 100%",
    accent: "340 100% 50%",              // Color de acento
    "accent-foreground": "0 0% 100%",

    // Colores de fondo
    background: "0 0% 100%",             // Fondo principal (blanco)
    foreground: "222 47% 11%",           // Texto principal (oscuro)
    muted: "210 40% 96%",                // Fondos sutiles
    "muted-foreground": "215 16% 47%",   // Texto secundario

    // Colores de UI
    card: "0 0% 100%",
    "card-foreground": "222 47% 11%",
    popover: "0 0% 100%",
    "popover-foreground": "222 47% 11%",

    // Bordes
    border: "214 32% 91%",
    input: "214 32% 91%",
    ring: "220 90% 56%",                 // Color del focus ring

    // Estados
    destructive: "0 84% 60%",            // Rojo para errores
    "destructive-foreground": "0 0% 98%",
    success: "142 71% 45%",              // Verde para éxito
    "success-foreground": "0 0% 98%",
    warning: "38 92% 50%",               // Amarillo/naranja
    "warning-foreground": "222 47% 11%",
    info: "199 89% 48%",                 // Azul para info
    "info-foreground": "0 0% 98%",
  },
  typography: {
    fontFamily: {
      sans: "Montserrat, system-ui, sans-serif",
      serif: "Lora, serif",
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
    containerPadding: "1.5rem",
    sectionSpacing: "5rem",
    cardPadding: "2rem",
    buttonPadding: "1rem 2rem",
  },
  radius: {
    sm: "0.375rem",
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
```

### Paso 2: Activa tu tema

```typescript
export const ACTIVE_THEME = miTemaPersonalizado;
```

### Paso 3: Añade las fuentes (si usas fuentes custom)

Edita `src/app/layout.tsx`:

```typescript
import { Montserrat, Lora } from "next/font/google";

const montserrat = Montserrat({ 
  subsets: ["latin"],
  variable: "--font-sans" 
});
const lora = Lora({ 
  subsets: ["latin"],
  variable: "--font-serif" 
});

// En el return:
<body className={`${montserrat.variable} ${lora.variable}`}>
```

---

## 🏗️ Arquitectura del Sistema

### Flujo de Datos

```
src/config/theme.ts (Configuración)
        ↓
src/app/globals.css (Variables CSS)
        ↓
tailwind.config.ts (Mapeo a Tailwind)
        ↓
Componentes (Uso de clases)
```

### Archivos Principales

1. **`src/config/theme.ts`** - Configuración central del tema
2. **`src/app/globals.css`** - Variables CSS generadas
3. **`tailwind.config.ts`** - Integración con Tailwind
4. **`src/lib/theme.ts`** - Helpers y utilidades

---

## 💻 Uso en Componentes

### Usando clases de Tailwind (Recomendado)

```tsx
// Los componentes automáticamente usan el tema activo
<div className="bg-primary text-primary-foreground">
  <h1 className="text-3xl font-bold">Título</h1>
  <p className="text-muted-foreground">Descripción</p>
</div>
```

### Colores disponibles como clases:

- `bg-primary` / `text-primary`
- `bg-secondary` / `text-secondary`
- `bg-accent` / `text-accent`
- `bg-destructive` / `text-destructive`
- `bg-muted` / `text-muted-foreground`
- `bg-card` / `text-card-foreground`
- `border-border`

### Usando componentes pre-construidos

```tsx
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";

<Button variant="primary">Click me</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="accent">Accent</Button>

<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
  </CardHeader>
  <CardContent>Contenido</CardContent>
</Card>
```

### Usando variables CSS directamente

```tsx
<div style={{ backgroundColor: "hsl(var(--primary))" }}>
  Custom styling
</div>
```

---

## ✅ Mejores Prácticas

### 1. Usa las variables del tema, no colores hardcoded

```tsx
// ✅ Correcto
<div className="bg-primary text-primary-foreground">

// ❌ Incorrecto
<div className="bg-blue-600 text-white">
```

### 2. Mantén consistencia en los colores

- Usa `primary` para acciones principales
- Usa `secondary` para acciones secundarias
- Usa `accent` para destacar elementos
- Usa `destructive` para acciones de eliminación

### 3. Respeta el sistema de espaciado

```tsx
// Usa las utilidades del tema
<div className="container-padding section-spacing">
```

### 4. Prueba tu tema en modo oscuro

El sistema soporta modo oscuro. Verifica que tu tema se vea bien en ambos modos.

### 5. Documenta tu tema personalizado

Si creas un tema para un cliente, documenta:
- Nombre del cliente
- Paleta de colores (con hex codes)
- Fuentes usadas
- Casos de uso específicos

---

## 🎯 Próximos Pasos

1. **Script de generación automática**: Generará `globals.css` desde `theme.ts`
2. **Theme Switcher UI**: Componente para cambiar temas en tiempo real
3. **Más temas predefinidos**: Ampliaremos la librería de temas
4. **Dark mode avanzado**: Cada tema tendrá su versión oscura personalizada

---

## 📞 Soporte

Para preguntas sobre el sistema de temas, consulta:
- `src/config/theme.ts` - Código documentado
- `AGENTS.md` - Guía para desarrolladores
- Este archivo - Guía de temas

**Última actualización**: Enero 2026
