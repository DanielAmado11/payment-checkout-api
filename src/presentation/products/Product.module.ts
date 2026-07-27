import { Module } from '@nestjs/common';
import { PrismaProductRepository } from '../../infrastructure/database/repositories/prisma-product.repository';
import { ProductController } from './Product.controller';
import { GetProductsUseCase } from 'src/application/use-cases/product/get-products.use-case';

@Module({
  controllers: [ProductController],
  providers: [
    GetProductsUseCase,
    {
      provide: 'ProductRepository',
      useClass: PrismaProductRepository,
    },
  ],
  exports: ['ProductRepository'],
})
export class ProductModule {}
