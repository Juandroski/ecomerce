# Guía Rápida: Cambiar Tema

Esta guía te muestra cómo cambiar el tema de tu e-commerce en **3 pasos**.

---

## 🚀 Cambio Rápido (3 pasos)

### Paso 1: Selecciona el tema

Abre `src/config/theme.ts` y cambia `ACTIVE_THEME`:

```typescript
// Opción 1: Modern Tech (Azul/Tecnología) - ACTUAL
export const ACTIVE_THEME = modernTechTheme;

// Opción 2: Luxury Fashion (Negro/Dorado)
export const ACTIVE_THEME = luxuryFashionTheme;

// Opción 3: Eco Natural (Verde/Natural)
export const ACTIVE_THEME = ecoNaturalTheme;

// Opción 4: Vibrant Street (Colorido/Urbano)
export const ACTIVE_THEME = vibrantStreetTheme;
```

### Paso 2: Genera las variables CSS

Ejecuta en tu terminal:

```bash
pnpm theme:generate
```

Esto mostrará las variables CSS generadas en la consola.

### Paso 3: Actualiza globals.css

1. **Copia** el bloque `:root { ... }` que se mostró en la consola
2. **Abre** `src/app/globals.css`
3. **Reemplaza** el contenido dentro de `@layer base { :root { ... } }`
4. **Guarda** el archivo
5. **Reinicia** el servidor: `pnpm dev`

¡Listo! Tu tienda ahora usa el nuevo tema.

---

## 📋 Ejemplo Completo

### 1. Cambiar a Luxury Fashion

```typescript
// src/config/theme.ts
export const ACTIVE_THEME = luxuryFashionTheme;
```

### 2. Generar variables

```bash
pnpm theme:generate
```

**Output:**
```css
:root {
  /* Theme: Luxury Fashion */
  
  --primary: 0 0% 9%;
  --primary-foreground: 0 0% 98%;
  --secondary: 45 100% 51%;
  --secondary-foreground: 0 0% 9%;
  --accent: 45 100% 51%;
  /* ... más variables ... */
}
```

### 3. Copiar a globals.css

```css
/* src/app/globals.css */

@layer base {
  :root {
    /* Theme: Luxury Fashion */  ← Pega aquí
    /* Generado desde: src/config/theme.ts */
    
    /* Colores (HSL) */
    --primary: 0 0% 9%;
    --primary-foreground: 0 0% 98%;
    --secondary: 45 100% 51%;
    --secondary-foreground: 0 0% 9%;
    /* ... resto de variables ... */
  }
  
  /* NO MODIFIQUES EL RESTO DEL ARCHIVO */
}
```

---

## 🎨 Temas Disponibles

| Tema | Archivo | Colores | Ideal Para |
|------|---------|---------|------------|
| Modern Tech | `modernTechTheme` | Azul oscuro + Azul brillante | Tecnología, Software |
| Luxury Fashion | `luxuryFashionTheme` | Negro + Dorado | Moda de lujo, Joyería |
| Eco Natural | `ecoNaturalTheme` | Verde + Tierra | Productos orgánicos |
| Vibrant Street | `vibrantStreetTheme` | Morado + Rosa | Streetwear, Arte |

---

## ✅ Verificación

Después de cambiar el tema, verifica que funcionó:

1. Abre `http://localhost:3000`
2. Los colores deberían haber cambiado
3. La tipografía debería ser diferente
4. Los botones y cards usan los nuevos colores

---

## 🔧 Troubleshooting

### ❌ "Los colores no cambiaron"

- Verifica que copiaste TODAS las variables del :root
- Asegúrate de reiniciar el servidor (`pnpm dev`)
- Verifica que el formato HSL sea correcto (sin `hsl()`)

### ❌ "El script theme:generate no funciona"

```bash
# Reinstala dependencias
pnpm install

# Intenta nuevamente
pnpm theme:generate
```

### ❌ "Errores de TypeScript"

```bash
# Verifica errores
pnpm type-check

# El archivo theme.ts debe estar sin errores
```

---

## 🎯 Crear Tema Personalizado

Ver guía completa en **[THEMING.md](./THEMING.md)**

Resumen:
1. Duplica un tema existente en `theme.ts`
2. Modifica los colores HSL
3. Cambia tipografía, spacing, etc.
4. Activa tu tema: `ACTIVE_THEME = miTema`
5. Genera variables: `pnpm theme:generate`
6. Copia a `globals.css`

---

## 📝 Notas Importantes

- ✅ **Formato HSL**: Los colores deben estar en formato `H S% L%` (sin `hsl()`)
- ✅ **Variables completas**: Copia TODAS las variables generadas
- ✅ **No modifiques @theme**: El bloque `@theme` en globals.css ya está configurado
- ✅ **Reinicia servidor**: Siempre reinicia después de cambiar variables

---

## 🚀 Automatización Futura

Estamos trabajando en:
- Script que actualice `globals.css` automáticamente
- UI para cambiar temas en tiempo real
- Hot reload al cambiar tema

Por ahora, el proceso manual toma menos de 1 minuto. 🎨
