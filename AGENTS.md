# AGENTS.md - Guía para Agentes de Código

Esta guía proporciona instrucciones para agentes de código que trabajan en este proyecto Next.js E-commerce.

## 📋 Información del Proyecto

- **Framework**: Next.js 16+ (App Router)
- **Lenguaje**: TypeScript 5+
- **Estilos**: Tailwind CSS 4+
- **Estructura**: `/src` directory
- **Gestor de Paquetes**: pnpm
- **Sistema de Temas**: CSS Variables + 4 temas pre-configurados

## 🚀 Comandos Principales

### Desarrollo y Build
```bash
pnpm dev          # Inicia servidor de desarrollo (localhost:3000)
pnpm build        # Construye la aplicación para producción
pnpm start        # Inicia servidor de producción
pnpm type-check   # Verifica errores de TypeScript sin emitir archivos
```

### Linting y Formateo
```bash
pnpm lint         # Ejecuta ESLint
pnpm lint:fix     # Ejecuta ESLint y corrige problemas automáticamente
pnpm format       # Formatea código con Prettier
pnpm format:check # Verifica formato sin modificar archivos
```

### Sistema de Temas
```bash
pnpm theme:generate  # Genera variables CSS del tema activo
```

### Testing
Actualmente no hay framework de testing configurado. Para añadir testing:
- **Jest + React Testing Library**: `pnpm add -D jest @testing-library/react @testing-library/jest-dom`
- **Vitest**: `pnpm add -D vitest @vitejs/plugin-react`

Para ejecutar un test individual (una vez configurado):
```bash
pnpm test path/to/test.spec.ts
```

## 📁 Estructura de Archivos

```
/
├── src/
│   ├── app/              # App Router pages y layouts
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   └── globals.css   # Estilos globales + variables del tema
│   ├── components/       # Componentes React reutilizables
│   ├── config/          # Configuración del proyecto
│   │   └── theme.ts     # ⭐ Sistema de temas (cambiar aquí para nuevo cliente)
│   ├── lib/             # Utilidades y funciones helper
│   ├── types/           # Definiciones de tipos TypeScript
│   └── ...
├── public/              # Archivos estáticos
└── ...
```

## 🎨 Guías de Estilo

### Imports
Orden de imports:
1. Imports externos (React, Next.js, librerías)
2. Imports internos usando alias `@/`
3. Imports relativos
4. Imports de tipos (usando `import type`)
5. Imports de estilos

```typescript
import { useState } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/Button";
import { formatCurrency } from "@/lib/utils";
import type { Product } from "@/types";

import "./styles.css";
```

### Naming Conventions

- **Archivos de componentes**: PascalCase (ej: `Button.tsx`, `ProductCard.tsx`)
- **Archivos de utilidades**: camelCase (ej: `utils.ts`, `formatters.ts`)
- **Componentes React**: PascalCase (ej: `function ProductCard()`)
- **Funciones**: camelCase (ej: `function formatCurrency()`)
- **Constantes**: UPPER_SNAKE_CASE (ej: `const MAX_ITEMS = 10`)
- **Variables**: camelCase (ej: `const userEmail = "..."`)
- **Tipos/Interfaces**: PascalCase (ej: `interface Product`, `type CartItem`)

### TypeScript

- **SIEMPRE** usa TypeScript, nunca archivos `.js` o `.jsx`
- Prefiere `interface` sobre `type` para objetos
- Usa `type` para uniones, intersecciones, y tipos primitivos
- Evita `any` - usa `unknown` si el tipo es realmente desconocido
- Usa tipos explícitos en parámetros de función
- Usa `import type` para imports de solo tipos

```typescript
// ✅ Correcto
interface User {
  id: string;
  name: string;
}

type Status = "pending" | "active" | "inactive";

function getUser(id: string): User | null {
  // ...
}

// ❌ Incorrecto
function getUser(id) {  // Sin tipos
  // ...
}
```

### React Components

- Usa **function components** (no class components)
- Prefiere **named exports** sobre default exports para componentes
- Usa tipos explícitos para props
- Self-closing tags cuando no hay children: `<Component />`
- Evita llaves innecesarias: usa `value` no `{value}` para strings

```typescript
// ✅ Correcto
interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
}

export function Button({ children, onClick, variant = "primary" }: ButtonProps) {
  return (
    <button onClick={onClick} className={variant}>
      {children}
    </button>
  );
}

// ❌ Incorrecto
export default function Button(props: any) {  // any type, default export
  return <button className={"primary"}>{props.children}</button>;
}
```

### Tailwind CSS

- Usa clases de Tailwind, evita CSS personalizado cuando sea posible
- Organiza clases: layout → spacing → sizing → colors → typography → effects
- Para clases condicionales complejas, crea una función helper en `@/lib/utils`
- Usa el helper `cn()` para combinar clases

```typescript
// ✅ Correcto
<div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md">

// Para lógica compleja
const buttonStyles = cn(
  "px-4 py-2 rounded-lg font-medium",
  variant === "primary" && "bg-blue-600 text-white",
  variant === "secondary" && "bg-gray-200 text-gray-900"
);
```

### Formateo (Prettier)

Configuración en `.prettierrc`:
- Semi-colons: **SÍ** (`;`)
- Comillas: **dobles** (`"`)
- Tab width: **2 espacios**
- Trailing commas: **ES5** (`es5`)
- Print width: **80 caracteres**

El formateo se aplica automáticamente con `pnpm format`.

### Error Handling

- Usa try-catch para operaciones asíncronas
- Maneja errores de manera específica, no genérica
- Registra errores con `console.error()` (permitido por ESLint)
- Muestra mensajes de error amigables al usuario

```typescript
// ✅ Correcto
try {
  const data = await fetchProducts();
  return data;
} catch (error) {
  console.error("Error fetching products:", error);
  throw new Error("No se pudieron cargar los productos");
}

// ❌ Incorrecto
try {
  const data = await fetchProducts();
} catch (e) {
  // Sin manejo del error
}
```

## 🔧 ESLint Rules

Reglas clave configuradas:
- `prefer-const`: Error si se usa `let` cuando debería ser `const`
- `no-console`: Warn (excepto `console.warn` y `console.error`)
- `@typescript-eslint/no-unused-vars`: Warn (excepto variables con prefijo `_`)
- `@typescript-eslint/no-explicit-any`: Warn
- `react/self-closing-comp`: Error - usa componentes auto-cerrados
- `react/jsx-curly-brace-presence`: Error - evita llaves innecesarias

## 🗂️ Patrones de Código

### Server vs Client Components

Por defecto, los componentes en App Router son **Server Components**.
Usa `"use client"` solo cuando necesites:
- Hooks de React (`useState`, `useEffect`, etc.)
- Event handlers (`onClick`, `onChange`, etc.)
- Browser APIs (`window`, `localStorage`, etc.)

```typescript
// Server Component (por defecto)
export function ProductList({ products }: { products: Product[] }) {
  return <div>{/* ... */}</div>;
}

// Client Component
"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

### Metadata y SEO

Define metadata en `layout.tsx` o `page.tsx`:

```typescript
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Página de Productos",
  description: "Encuentra los mejores productos aquí",
};
```

### API Routes

Crea API routes en `src/app/api/`:

```typescript
// src/app/api/products/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const products = await getProducts();
  return NextResponse.json(products);
}
```

## 🎨 Sistema de Temas

Este proyecto usa un **sistema de temas multi-cliente** basado en CSS Variables.

### Cambiar Tema para un Nuevo Cliente

1. Abre `src/config/theme.ts`
2. Cambia `ACTIVE_THEME` a uno de los temas disponibles:
   - `modernTechTheme` - Azul/Tecnología
   - `luxuryFashionTheme` - Negro/Dorado  
   - `ecoNaturalTheme` - Verde/Natural
   - `vibrantStreetTheme` - Colorido/Urbano

```typescript
// En src/config/theme.ts
export const ACTIVE_THEME = luxuryFashionTheme; // Cambia esto
```

3. Genera las variables CSS:
```bash
pnpm theme:generate
```

4. Copia las variables generadas al `src/app/globals.css` (dentro del `:root`)
5. Reinicia el servidor: `pnpm dev`

**Ver guía completa**: `THEMING.md` o `QUICKSTART.md`

### Crear Tema Personalizado

Duplica un tema existente en `src/config/theme.ts` y modifica:
- Colores (formato HSL: `"220 90% 56%"`)
- Tipografía (fuentes y tamaños)
- Espaciado y border radius
- Sombras

### Uso en Componentes

```typescript
// Usa clases de Tailwind con variables del tema
<div className="bg-primary text-primary-foreground">
  <h1 className="text-3xl font-bold">Título</h1>
</div>

// Usa componentes que respetan el tema
import { Button } from "@/components/Button";
<Button variant="primary">Click</Button>
```

## 📝 Mejores Prácticas

1. **Siempre ejecuta `pnpm type-check` antes de commit**
2. **Ejecuta `pnpm lint:fix` para corregir problemas automáticamente**
3. **Usa el alias `@/` para imports absolutos** (ej: `@/components/Button`)
4. **Mantén componentes pequeños y enfocados** (máx. 200 líneas)
5. **Extrae lógica compleja a funciones en `/lib`**
6. **Define tipos en `/types` cuando sean compartidos**
7. **Usa Server Components cuando sea posible** para mejor performance
8. **Optimiza imágenes con `next/image`**
9. **No commits código que no pase el linter**

## 🚨 Errores Comunes

- ❌ Olvidar `"use client"` en componentes con hooks
- ❌ Usar `any` en lugar de tipos específicos
- ❌ No definir tipos para props de componentes
- ❌ Importar componentes de servidor en componentes de cliente
- ❌ No optimizar imágenes (usa `<Image />` de Next.js)
- ❌ Usar `console.log` en producción (usa `console.error` para errores)

---

**Última actualización**: Enero 2026
