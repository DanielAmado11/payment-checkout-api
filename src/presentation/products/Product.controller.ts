import { Controller, Get } from '@nestjs/common';
import { GetProductsUseCase } from '../../application/use-cases/product/get-products.use-case';

@Controller('products')
export class ProductController {
  constructor(private readonly getProductsUseCase: GetProductsUseCase) {}

  @Get()
  async findAll() {
    return this.getProductsUseCase.execute();
  }
}
