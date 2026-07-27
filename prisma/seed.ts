import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: 'Smartphone Pro',
        description: 'Smartphone de última generación con 256GB',
        price: 3500,
        stock: 15,
        imageUrl: 'https://example.com/smartphone.png',
      },
      {
        name: 'Wireless Headphones',
        description: 'Audífonos inalámbricos con cancelación de ruido',
        price: 800,
        stock: 20,
        imageUrl: 'https://example.com/headphones.png',
      },
      {
        name: 'Smart Watch',
        description: 'Reloj inteligente deportivo',
        price: 1200,
        stock: 10,
        imageUrl: 'https://example.com/watch.png',
      },
    ],
    skipDuplicates: true,
  });
}

main()
  .then(() => {
    console.log('Seed completed');
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
