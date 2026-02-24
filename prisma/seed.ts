import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
  log: ['query', 'info', 'warn', 'error'],
});

async function main() {
  console.log('🌱 Iniciando seed...');

  // Crear categorías
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'anillos' },
      update: {},
      create: {
        name: 'Anillos',
        slug: 'anillos',
        description: 'Anillos de compromiso, matrimonio y moda',
        imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'collares' },
      update: {},
      create: {
        name: 'Collares',
        slug: 'collares',
        description: 'Collares elegantes y modernos',
        imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'aretes' },
      update: {},
      create: {
        name: 'Aretes',
        slug: 'aretes',
        description: 'Aretes para toda ocasión',
        imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'pulseras' },
      update: {},
      create: {
        name: 'Pulseras',
        slug: 'pulseras',
        description: 'Pulseras delicadas y sofisticadas',
        imageUrl: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&q=80',
      },
    }),
  ]);

  console.log('✅ Categorías creadas:', categories.length);

  // Crear productos de ejemplo
  const products = await Promise.all([
    // Anillos
    prisma.product.upsert({
      where: { slug: 'anillo-compromiso-diamante' },
      update: {},
      create: {
        name: 'Anillo de Compromiso Diamante',
        slug: 'anillo-compromiso-diamante',
        description: 'Elegante anillo de compromiso en oro blanco 18k con diamante central de 0.5ct',
        price: 25000,
        compareAt: 30000,
        stock: 5,
        images: [
          'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
          'https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&q=80',
        ],
        categoryId: categories[0].id,
        attributes: {
          material: 'Oro blanco 18k',
          peso: '3.5g',
          piedras: ['Diamante 0.5ct'],
          talla: '6',
          acabado: 'Pulido brillante',
          garantia: '2 años',
        },
        featured: true,
      },
    }),
    prisma.product.upsert({
      where: { slug: 'anillo-oro-rosa-solitario' },
      update: {},
      create: {
        name: 'Anillo Solitario Oro Rosa',
        slug: 'anillo-oro-rosa-solitario',
        description: 'Hermoso anillo solitario en oro rosa 14k con circonita',
        price: 8500,
        compareAt: 10000,
        stock: 10,
        images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80'],
        categoryId: categories[0].id,
        attributes: {
          material: 'Oro rosa 14k',
          peso: '2.8g',
          piedras: ['Circonita cúbica'],
          talla: '7',
          acabado: 'Pulido mate',
          garantia: '1 año',
        },
        featured: true,
      },
    }),

    // Collares
    prisma.product.upsert({
      where: { slug: 'collar-perlas-cultivadas' },
      update: {},
      create: {
        name: 'Collar de Perlas Cultivadas',
        slug: 'collar-perlas-cultivadas',
        description: 'Collar clásico de perlas cultivadas con broche de oro',
        price: 15000,
        stock: 8,
        images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80'],
        categoryId: categories[1].id,
        attributes: {
          material: 'Perlas cultivadas, broche oro 14k',
          peso: '25g',
          longitud: '45cm',
          acabado: 'Lustre natural',
          garantia: '1 año',
        },
        featured: false,
      },
    }),
    prisma.product.upsert({
      where: { slug: 'collar-cadena-oro-dije-corazon' },
      update: {},
      create: {
        name: 'Collar Cadena con Dije de Corazón',
        slug: 'collar-cadena-oro-dije-corazon',
        description: 'Delicado collar en oro amarillo con dije de corazón',
        price: 6500,
        compareAt: 7500,
        stock: 15,
        images: [
          'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
          'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80',
        ],
        categoryId: categories[1].id,
        attributes: {
          material: 'Oro amarillo 14k',
          peso: '3.2g',
          longitud: '40cm',
          acabado: 'Pulido brillante',
          garantia: '1 año',
        },
        featured: true,
      },
    }),

    // Aretes
    prisma.product.upsert({
      where: { slug: 'aretes-boton-diamante' },
      update: {},
      create: {
        name: 'Aretes de Botón con Diamante',
        slug: 'aretes-boton-diamante',
        description: 'Aretes clásicos de botón en oro blanco con diamantes',
        price: 12000,
        stock: 12,
        images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80'],
        categoryId: categories[2].id,
        attributes: {
          material: 'Oro blanco 18k',
          peso: '1.5g (par)',
          piedras: ['Diamante 0.25ct cada uno'],
          acabado: 'Pulido brillante',
          garantia: '2 años',
        },
        featured: false,
      },
    }),
    prisma.product.upsert({
      where: { slug: 'aretes-colgantes-esmeralda' },
      update: {},
      create: {
        name: 'Aretes Colgantes con Esmeralda',
        slug: 'aretes-colgantes-esmeralda',
        description: 'Elegantes aretes colgantes en oro amarillo con esmeraldas',
        price: 18500,
        compareAt: 22000,
        stock: 6,
        images: [
          'https://images.unsplash.com/photo-1629216176737-3a3fff5e29b1?w=800&q=80',
          'https://images.unsplash.com/photo-1617038260890-a5a0e7d5b67f?w=800&q=80',
        ],
        categoryId: categories[2].id,
        attributes: {
          material: 'Oro amarillo 18k',
          peso: '4.2g (par)',
          piedras: ['Esmeralda 0.8ct total', 'Diamantes'],
          longitud: '3cm',
          acabado: 'Pulido brillante',
          garantia: '2 años',
        },
        featured: true,
      },
    }),

    // Pulseras
    prisma.product.upsert({
      where: { slug: 'pulsera-eslabones-oro' },
      update: {},
      create: {
        name: 'Pulsera de Eslabones en Oro',
        slug: 'pulsera-eslabones-oro',
        description: 'Pulsera elegante de eslabones en oro amarillo 14k',
        price: 9500,
        stock: 10,
        images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80'],
        categoryId: categories[3].id,
        attributes: {
          material: 'Oro amarillo 14k',
          peso: '8.5g',
          longitud: '18cm',
          acabado: 'Pulido brillante',
          garantia: '1 año',
        },
        featured: false,
      },
    }),
    prisma.product.upsert({
      where: { slug: 'pulsera-tenis-circonitas' },
      update: {},
      create: {
        name: 'Pulsera Tenis con Circonitas',
        slug: 'pulsera-tenis-circonitas',
        description: 'Deslumbrante pulsera tenis con circonitas en plata 925',
        price: 4500,
        compareAt: 5500,
        stock: 20,
        images: [
          'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&q=80',
          'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80',
        ],
        categoryId: categories[3].id,
        attributes: {
          material: 'Plata 925 rodiada',
          peso: '12g',
          piedras: ['Circonitas cúbicas AAA'],
          longitud: '17cm',
          acabado: 'Rodiado brillante',
          garantia: '6 meses',
        },
        featured: true,
      },
    }),
  ]);

  console.log('✅ Productos creados:', products.length);
  console.log('🎉 Seed completado exitosamente!');
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
