import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Prefijo para todas las rutas
  app.setGlobalPrefix('api');

  // Validación global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Elimina propiedades no definidas en los DTO
      forbidNonWhitelisted: true, // Lanza error si llegan propiedades extra
      transform: true, // Convierte automáticamente los tipos
    }),
  );

  // Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('Checkout API')
    .setDescription('API para el proceso de compra y pago del challenge')
    .setVersion('1.0.0')
    .addTag('Products')
    .addTag('Customers')
    .addTag('Transactions')
    .addTag('Deliveries')
    .addTag('Payments')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);

  console.log(
    `🚀 Application running on http://localhost:${process.env.PORT ?? 3000}/api`,
  );

  console.log(
    `📖 Swagger available at http://localhost:${process.env.PORT ?? 3000}/api/docs`,
  );
}

bootstrap();
