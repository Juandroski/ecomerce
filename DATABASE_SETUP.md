# Configuración de Base de Datos - Supabase + Prisma

## ✅ Tareas Completadas

- ✅ Archivo `.env` creado con plantilla de configuración
- ✅ Archivo `.env.example` creado para documentación
- ✅ Prisma ORM instalado (prisma + @prisma/client)
- ✅ Prisma inicializado en el proyecto
- ✅ Schema de base de datos creado con modelos:
  - `Product` - Productos de joyería con atributos dinámicos
  - `Category` - Categorías de productos
- ✅ Cliente de Prisma configurado en `src/lib/prisma.ts`
- ✅ Tipos TypeScript creados en `src/types/database.ts`

## 🔧 Próximos Pasos (IMPORTANTE)

### 1. Configurar Credenciales de Supabase

Necesitas obtener tu contraseña y claves de Supabase:

1. **Ve a tu proyecto de Supabase**: https://app.supabase.com/project/tnotjhytgsfhtafkwusw

2. **Obtén la contraseña de la base de datos**:
   - Settings > Database > Database password
   - Si no la recuerdas, puedes resetearla

3. **Obtén las URLs de conexión**:
   - Settings > Database > Connection String
   - Copia la "Connection string" y la "Direct connection"

4. **Obtén la clave pública (opcional)**:
   - Settings > API > Project API keys > `anon` `public`

5. **Edita el archivo `.env`** y reemplaza:
   ```env
   DATABASE_URL="postgresql://postgres:TU_PASSWORD_AQUI@db.tnotjhytgsfhtafkwusw.supabase.co:6543/postgres?pgbouncer=true"
   DIRECT_URL="postgresql://postgres:TU_PASSWORD_AQUI@db.tnotjhytgsfhtafkwusw.supabase.co:5432/postgres"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="TU_ANON_KEY_AQUI"
   ```

### 2. Generar Cliente de Prisma

Una vez configurado el `.env`, ejecuta:

```bash
pnpm prisma generate
```

Esto generará los tipos TypeScript de Prisma basados en tu schema.

### 3. Crear las Tablas en Supabase (Migración)

Ejecuta la primera migración para crear las tablas:

```bash
pnpm prisma migrate dev --name init
```

Esto creará:

- Tabla `products`
- Tabla `categories`
- Índices y relaciones

### 4. (Opcional) Seed de Datos Iniciales

Puedes crear un archivo `prisma/seed.ts` para poblar la base de datos con productos de ejemplo:

```bash
# Primero crea el archivo seed.ts (puedo ayudarte con esto)
# Luego ejecuta:
pnpm prisma db seed
```

## 📊 Estructura de la Base de Datos

### Tabla: `categories`

- `id` - ID único (cuid)
- `name` - Nombre de la categoría
- `slug` - URL amigable
- `description` - Descripción (opcional)
- `imageUrl` - Imagen de categoría (opcional)
- `createdAt`, `updatedAt` - Timestamps

**Categorías sugeridas para joyería:**

- Anillos
- Collares
- Aretes
- Pulseras
- Relojes
- Accesorios

### Tabla: `products`

- `id` - ID único (cuid)
- `name` - Nombre del producto
- `slug` - URL amigable
- `description` - Descripción del producto
- `price` - Precio actual
- `compareAt` - Precio de comparación (para descuentos)
- `stock` - Cantidad disponible
- `images` - Array de URLs de imágenes
- `categoryId` - Relación con categoría
- `attributes` - JSON con atributos específicos (material, peso, piedras, etc.)
- `featured` - Destacar producto
- `isActive` - Producto activo/inactivo
- `createdAt`, `updatedAt` - Timestamps

**Ejemplo de `attributes` para joyería:**

```json
{
  "material": "Oro 18k",
  "peso": "5.2g",
  "piedras": ["Diamante 0.5ct"],
  "talla": "7",
  "acabado": "Pulido brillante",
  "garantia": "1 año"
}
```

## 🛠️ Comandos Útiles

```bash
# Generar cliente de Prisma
pnpm prisma generate

# Crear migración
pnpm prisma migrate dev --name nombre_migracion

# Ver base de datos en navegador
pnpm prisma studio

# Resetear base de datos (⚠️ CUIDADO: borra todos los datos)
pnpm prisma migrate reset

# Ver estado de migraciones
pnpm prisma migrate status
```

## 🔐 Seguridad

- ✅ `.env` está en `.gitignore` - NO se subirá a Git
- ✅ `.env.example` sirve como plantilla sin datos sensibles
- ⚠️ NUNCA compartas tu archivo `.env` o subas las credenciales a Git

## 📝 Uso del Cliente de Prisma

Una vez generado el cliente, puedes usarlo en tus Server Components o API Routes:

```typescript
import { prisma } from "@/lib/prisma";

// Obtener todos los productos
const products = await prisma.product.findMany({
  include: {
    category: true,
  },
  where: {
    isActive: true,
  },
});

// Crear un producto
const product = await prisma.product.create({
  data: {
    name: "Anillo de Diamantes",
    slug: "anillo-diamantes",
    description: "Hermoso anillo de oro con diamante",
    price: 15000,
    stock: 5,
    images: ["https://..."],
    categoryId: "...",
    attributes: {
      material: "Oro 18k",
      peso: "5.2g",
      piedras: ["Diamante 0.5ct"],
    },
  },
});
```

## ❓ Problemas Comunes

### Error: "Can't reach database server"

- Verifica que la contraseña en `DATABASE_URL` sea correcta
- Verifica que puedas acceder a Supabase desde tu red

### Error al hacer migrate

- Usa `DIRECT_URL` para migraciones (puerto 5432)
- Verifica que ambas URLs estén configuradas en `.env`

### Tipos no reconocidos

- Ejecuta `pnpm prisma generate` después de cambiar el schema
- Reinicia el servidor TypeScript en tu editor

---

**Siguiente paso**: Configura las credenciales en `.env` y ejecuta `pnpm prisma generate`
