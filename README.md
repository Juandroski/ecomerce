# 🛍️ E-commerce de Joyería - Next.js

Aplicación de e-commerce moderna y completa desarrollada con Next.js 16, TypeScript, Tailwind CSS 4, Prisma y PostgreSQL.

## ✨ Características Principales

- 🛒 **Carrito de Compras Funcional** - Persistencia en LocalStorage con Zustand
- 🎨 **4 Temas Intercambiables** - Cambio en tiempo real sin recargar la página
- 💎 **Catálogo de Productos** - 8 productos de joyería con imágenes reales
- 🏷️ **Sistema de Descuentos** - Precios comparativos y badges de descuento
- 📦 **Validación de Stock** - Control de inventario en tiempo real
- 📱 **Diseño Responsive** - Optimizado para todos los dispositivos
- 🎯 **Type-Safe** - TypeScript en todo el proyecto
- ⚡ **Next.js 16+** - App Router con Server Components
- 💨 **Tailwind CSS 4+** - Estilos utilitarios con variables CSS
- 🗄️ **PostgreSQL + Prisma** - Base de datos relacional con ORM moderno

## 🚀 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** v18 o superior ([Descargar](https://nodejs.org/))
- **pnpm** v8 o superior (Instalar: `npm install -g pnpm`)
- **PostgreSQL** v14 o superior ([Descargar](https://www.postgresql.org/download/))

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd Ecomerce
```

### 2. Instalar dependencias

```bash
pnpm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```bash
cp .env.example .env
```

Edita el archivo `.env` y configura tu base de datos PostgreSQL:

```env
# Database
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/ecomerce_db"

# Ejemplo con valores por defecto de PostgreSQL:
# DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecomerce_db"
```

### 4. Configurar la base de datos

```bash
# Generar el cliente de Prisma
pnpm db:generate

# Crear las tablas en la base de datos
pnpm db:push

# Poblar la base de datos con datos de ejemplo
pnpm db:seed
```

### 5. Ejecutar el servidor de desarrollo

```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🏗️ Build para Producción

```bash
pnpm build
pnpm start
```

## 🎨 Sistema de Temas

El proyecto incluye 4 temas pre-configurados que los usuarios pueden cambiar en tiempo real desde la interfaz:

### Temas Disponibles

| Tema | Descripción | Ideal Para |
|------|-------------|------------|
| **💻 Modern Tech** | Azul/Tecnología | Electrónica, Software |
| **👑 Luxury Fashion** | Negro/Dorado | Joyería, Moda de lujo |
| **🌿 Eco Natural** | Verde/Natural | Productos orgánicos, Eco-friendly |
| **🎨 Vibrant Street** | Colorido/Urbano | Streetwear, Arte |

### Cambiar Tema desde la Interfaz

Los usuarios pueden cambiar el tema haciendo clic en:
- **Desktop**: Botón "Tema" en el header (dropdown completo)
- **Mobile**: Botones de emoji (💻 👑 🌿 🎨) para cambio rápido

Los cambios se guardan automáticamente en LocalStorage.

## 🗂️ Estructura del Proyecto

```
Ecomerce/
├── prisma/
│   ├── schema.prisma       # Esquema de base de datos
│   └── seed.ts            # Datos de ejemplo (8 productos)
├── src/
│   ├── app/               # App Router de Next.js
│   │   ├── api/           # API Routes (productos, categorías)
│   │   ├── products/      # Página de productos
│   │   ├── layout.tsx     # Layout principal con Header
│   │   ├── page.tsx       # Página de inicio
│   │   └── globals.css    # Estilos globales + variables de temas
│   ├── components/        # Componentes React
│   │   ├── Button.tsx             # Botón reutilizable
│   │   ├── Card.tsx               # Card component
│   │   ├── CartButton.tsx         # Botón del carrito con badge
│   │   ├── CartDrawer.tsx         # Drawer lateral del carrito
│   │   ├── Header.tsx             # Navbar con navegación
│   │   ├── ProductCard.tsx        # Card de producto
│   │   ├── ProductGrid.tsx        # Grid de productos
│   │   ├── ThemeSwitcher.tsx      # Selector de temas (desktop)
│   │   ├── QuickThemeSelector.tsx # Selector rápido (mobile)
│   │   └── ThemeProvider.tsx      # Provider global de temas
│   ├── config/
│   │   └── theme.ts       # 4 temas pre-configurados
│   ├── lib/
│   │   ├── stores/
│   │   │   ├── cart-store.ts   # Store del carrito (Zustand)
│   │   │   └── theme-store.ts  # Store de temas (Zustand)
│   │   ├── prisma.ts      # Cliente de Prisma
│   │   ├── theme.ts       # Utilidades de temas
│   │   └── utils.ts       # Utilidades generales
│   └── types/             # Tipos TypeScript
│       ├── cart.ts        # Tipos del carrito
│       ├── product.ts     # Tipos de productos
│       ├── database.ts    # Tipos de DB
│       └── index.ts       # Re-exports
├── .env.example          # Ejemplo de variables de entorno
├── package.json
├── tailwind.config.ts
├── next.config.ts        # Configuración de Next.js + imágenes
└── tsconfig.json
```

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 16+ (App Router)
- **Lenguaje**: TypeScript 5+
- **Estilos**: Tailwind CSS 4+ con CSS Variables
- **Base de Datos**: PostgreSQL 14+
- **ORM**: Prisma 7+
- **Estado Global**: Zustand (carrito + temas)
- **Imágenes**: Next/Image + Unsplash
- **Linting**: ESLint + Prettier
- **Gestor de Paquetes**: pnpm

## 📝 Scripts Disponibles

### Desarrollo
```bash
pnpm dev          # Servidor de desarrollo (localhost:3000)
pnpm build        # Build de producción
pnpm start        # Servidor de producción
pnpm type-check   # Verificar tipos TypeScript
```

### Base de Datos
```bash
pnpm db:generate  # Generar cliente de Prisma
pnpm db:push      # Sincronizar schema con DB
pnpm db:migrate   # Crear migración
pnpm db:studio    # Abrir Prisma Studio (GUI)
pnpm db:seed      # Poblar DB con datos de ejemplo
```

### Calidad de Código
```bash
pnpm lint         # Ejecutar ESLint
pnpm format       # Formatear con Prettier
pnpm format:check # Verificar formato
```

### Temas
```bash
pnpm theme:generate  # Generar variables CSS del tema
```

## 🗄️ Base de Datos

### Modelo de Datos

- **categories**: Categorías de productos (id, name, slug, description, imageUrl)
- **products**: Productos (id, name, slug, description, price, compareAt, stock, images[], categoryId, attributes, featured)

### Datos de Ejemplo Incluidos

**Categorías (4)**:
- Anillos
- Collares
- Aretes
- Pulseras

**Productos (8)**:
- Anillo de Compromiso Diamante ($25,000 MXN)
- Anillo Solitario Oro Rosa ($8,500 MXN)
- Collar de Perlas Cultivadas ($15,000 MXN)
- Collar Cadena con Dije de Corazón ($6,500 MXN)
- Aretes de Botón con Diamante ($12,000 MXN)
- Aretes Colgantes con Esmeralda ($18,500 MXN)
- Pulsera de Eslabones en Oro ($9,500 MXN)
- Pulsera Tenis con Circonitas ($4,500 MXN)

Todos con imágenes reales de Unsplash.

## 🔧 Solución de Problemas

### Error: "Cannot find module '@prisma/client'"

```bash
pnpm db:generate
```

### Error: "Database connection failed"

Verifica que PostgreSQL esté corriendo:

```bash
# macOS
brew services list
brew services start postgresql@14

# Windows
# Inicia PostgreSQL desde Services

# Linux
sudo systemctl status postgresql
sudo systemctl start postgresql
```

Verifica que `DATABASE_URL` en `.env` sea correcta.

### Error: Imágenes no se cargan

Las imágenes vienen de Unsplash. Verifica:
1. Tu conexión a internet
2. Que `next.config.ts` tenga configurado `images.remotePatterns`

### Reiniciar Base de Datos (⚠️ Elimina todos los datos)

```bash
pnpm db:push --force-reset
pnpm db:seed
```

## 🌐 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a [Vercel](https://vercel.com)
2. Configura `DATABASE_URL` en Environment Variables
3. Deploy automático

### Railway / Render

Compatible con cualquier servicio que soporte Node.js y PostgreSQL.

**Variables de entorno necesarias**:
- `DATABASE_URL`

## 📚 Documentación Adicional

- **[AGENTS.md](./AGENTS.md)** - Guías para desarrolladores y agentes de código
- **[THEMING.md](./THEMING.md)** - Sistema de temas detallado
- **[QUICKSTART.md](./QUICKSTART.md)** - Guía rápida de inicio

## 🚧 Próximas Funcionalidades

- [ ] **Pasarela de pagos** (Stripe/PayPal/MercadoPago)
- [ ] Autenticación de usuarios (NextAuth)
- [ ] Panel de administración
- [ ] Sistema de búsqueda
- [ ] Filtros de productos
- [ ] Wishlist/Lista de deseos
- [ ] Historial de pedidos
- [ ] Reviews y ratings

## 🤝 Contribuir

Lee **[AGENTS.md](./AGENTS.md)** para conocer las guías de estilo y mejores prácticas antes de contribuir.

## 📄 Licencia

MIT License - Ver archivo LICENSE para más detalles.

## 🆘 Soporte

¿Problemas? Abre un issue en GitHub o consulta la documentación en AGENTS.md.

---

**Desarrollado con ❤️ usando Next.js 16, TypeScript, Tailwind CSS 4, Prisma y PostgreSQL**
