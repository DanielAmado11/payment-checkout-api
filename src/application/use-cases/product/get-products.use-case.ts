import type { ProductRepository } from '../../../domain/ports/repositories/product.repository';
import { Product } from '../../../domain/entities/Product.entity';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class GetProductsUseCase {
  constructor(
    @Inject('ProductRepository')
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(): Promise<Product[]> {
    return this.productRepository.findAll();
  }
}
