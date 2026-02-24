# Ejemplos de Uso del Sistema de Temas

Este archivo contiene ejemplos prácticos de cómo usar el sistema de temas.

## 🎨 Ejemplos de Componentes

### 1. Botones con Variantes

```tsx
import { Button } from "@/components/Button";

export function ButtonExamples() {
  return (
    <div className="space-y-4">
      {/* Variantes de color */}
      <Button variant="primary">Botón Primario</Button>
      <Button variant="secondary">Botón Secundario</Button>
      <Button variant="accent">Botón de Acento</Button>
      <Button variant="destructive">Eliminar</Button>
      <Button variant="outline">Outline</Button>

      {/* Diferentes tamaños */}
      <Button variant="primary" size="sm">Pequeño</Button>
      <Button variant="primary" size="md">Mediano</Button>
      <Button variant="primary" size="lg">Grande</Button>

      {/* Disabled */}
      <Button variant="primary" disabled>Deshabilitado</Button>
    </div>
  );
}
```

### 2. Cards con el Sistema de Temas

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/Card";
import { Button } from "@/components/Button";

export function ProductCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Producto Premium</CardTitle>
        <CardDescription>
          Descripción del producto usando colores del tema
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Este card automáticamente usa los colores del tema activo.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="primary">Comprar Ahora</Button>
      </CardFooter>
    </Card>
  );
}
```

### 3. Layout con Colores del Tema

```tsx
export function ThemedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">Mi Tienda</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto container-padding">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-muted border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">
            © 2026 Mi Tienda
          </p>
        </footer>
      </footer>
    </div>
  );
}
```

### 4. Estados de Mensajes

```tsx
export function AlertExamples() {
  return (
    <div className="space-y-4">
      {/* Success */}
      <div className="bg-success text-success-foreground p-4 rounded-lg">
        ✅ ¡Operación exitosa!
      </div>

      {/* Error */}
      <div className="bg-destructive text-destructive-foreground p-4 rounded-lg">
        ❌ Error en la operación
      </div>

      {/* Warning */}
      <div className="bg-warning text-warning-foreground p-4 rounded-lg">
        ⚠️ Advertencia importante
      </div>

      {/* Info */}
      <div className="bg-info text-info-foreground p-4 rounded-lg">
        ℹ️ Información útil
      </div>
    </div>
  );
}
```

### 5. Formularios con el Tema

```tsx
export function ThemedForm() {
  return (
    <form className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Nombre
        </label>
        <input
          type="text"
          className="input w-full"
          placeholder="Tu nombre"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Email
        </label>
        <input
          type="email"
          className="input w-full"
          placeholder="tu@email.com"
        />
      </div>

      <Button variant="primary" type="submit">
        Enviar
      </Button>
    </form>
  );
}
```

### 6. Gradientes con Colores del Tema

```tsx
export function GradientHeader() {
  return (
    <div className="gradient-primary p-12 rounded-lg text-white">
      <h1 className="text-4xl font-bold">Título con Gradiente</h1>
      <p className="text-lg opacity-90">
        Este gradiente usa los colores primary y accent del tema
      </p>
    </div>
  );
}
```

### 7. Lista de Productos

```tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/Card";
import { Button } from "@/components/Button";

export function ProductGrid() {
  const products = [
    { id: 1, name: "Producto 1", price: 99 },
    { id: 2, name: "Producto 2", price: 149 },
    { id: 3, name: "Producto 3", price: 199 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <Card key={product.id}>
          <CardHeader>
            <CardTitle>{product.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">
              ${product.price}
            </p>
            <Button variant="accent" className="mt-4 w-full">
              Agregar al carrito
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
```

### 8. Uso de Variables CSS Directamente

```tsx
export function CustomStyledComponent() {
  return (
    <div
      style={{
        backgroundColor: "hsl(var(--primary))",
        color: "hsl(var(--primary-foreground))",
        padding: "var(--spacing-cardPadding)",
        borderRadius: "var(--radius-lg)",
      }}
    >
      Componente con estilos inline usando variables CSS
    </div>
  );
}
```

### 9. Helpers del Tema

```tsx
import { getActiveTheme, getThemeColor, getThemeName } from "@/lib/theme";

export function ThemeInfo() {
  const theme = getActiveTheme();
  const themeName = getThemeName();
  const primaryColor = getThemeColor("primary");

  return (
    <div className="bg-card p-6 rounded-lg border border-border">
      <h3 className="text-xl font-bold mb-4">Información del Tema</h3>
      <dl className="space-y-2">
        <div>
          <dt className="text-sm text-muted-foreground">Tema Activo:</dt>
          <dd className="font-semibold">{themeName}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Color Primario:</dt>
          <dd className="font-semibold">{primaryColor}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Familia de Fuente:</dt>
          <dd className="font-semibold">{theme.typography.fontFamily.sans}</dd>
        </div>
      </dl>
    </div>
  );
}
```

## 🎯 Clases Útiles del Tema

### Colores de Texto
- `text-foreground` - Texto principal
- `text-muted-foreground` - Texto secundario
- `text-primary` - Texto en color primario
- `text-card-foreground` - Texto en cards

### Colores de Fondo
- `bg-background` - Fondo principal
- `bg-card` - Fondo de cards
- `bg-muted` - Fondo sutil
- `bg-primary` - Fondo primario

### Bordes
- `border-border` - Borde estándar
- `border-input` - Borde de inputs
- `ring-ring` - Ring de focus

### Utilidades Personalizadas
- `container-padding` - Padding del contenedor
- `section-spacing` - Espaciado entre secciones
- `gradient-primary` - Gradiente primario
- `gradient-secondary` - Gradiente secundario

## 📝 Convenciones

1. **SIEMPRE usa las variables del tema** en lugar de colores hardcoded
2. **Reutiliza los componentes** (Button, Card) en lugar de crear nuevos
3. **Usa las clases de utilidad** cuando sea posible
4. **Documenta colores personalizados** si los necesitas crear
