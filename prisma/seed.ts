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
        imageUrl:
          'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        name: 'Wireless Headphones',
        description: 'Audífonos inalámbricos con cancelación de ruido',
        price: 800,
        stock: 20,
        imageUrl:
          'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        name: 'Smart Watch',
        description: 'Reloj inteligente deportivo',
        price: 1200,
        stock: 10,
        imageUrl:
          'https://media.istockphoto.com/id/1286099942/photo/close-up-of-hand-touching-smartwatch-with-health-app-on-the-screen-gadget-for-fitness-active.jpg?s=1024x1024&w=is&k=20&c=bKWzMomyZa9YPlgF-kAW0X1DHo1pm9InlCYDq6SOmSs=',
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
