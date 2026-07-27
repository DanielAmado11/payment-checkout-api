import { Injectable } from '@nestjs/common';
import { ProductRepository } from '../../../domain/ports/repositories/product.repository';
import { Product } from '../../../domain/entities/Product.entity';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PrismaProductRepository implements ProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Product[]> {
    const products = await this.prisma.product.findMany({
      where: {
        active: true,
      },
    });

    return products.map(
      (product) =>
        new Product(
          product.id,
          product.name,
          product.description,
          Number(product.price),
          product.stock,
          product.imageUrl,
          product.active,
        ),
    );
  }

  async findById(id: string): Promise<Product | null> {
    const product = await this.prisma.product.findUnique({
      where: {
        id,
      },
    });

    if (!product) return null;

    return new Product(
      product.id,
      product.name,
      product.description,
      Number(product.price),
      product.stock,
      product.imageUrl,
      product.active,
    );
  }

  async save(product: Product): Promise<Product> {
    const saved = await this.prisma.product.create({
      data: {
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        imageUrl: product.imageUrl,
        active: product.active,
      },
    });

    return new Product(
      saved.id,
      saved.name,
      saved.description,
      Number(saved.price),
      saved.stock,
      saved.imageUrl,
      saved.active,
    );
  }

  async update(product: Product): Promise<Product> {
    const updated = await this.prisma.product.update({
      where: {
        id: product.id,
      },
      data: {
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        imageUrl: product.imageUrl,
        active: product.active,
      },
    });

    return new Product(
      updated.id,
      updated.name,
      updated.description,
      Number(updated.price),
      updated.stock,
      updated.imageUrl,
      updated.active,
    );
  }

  async decreaseStock(productId: string, quantity: number): Promise<void> {
    await this.prisma.product.update({
      where: {
        id: productId,
      },
      data: {
        stock: {
          decrement: quantity,
        },
      },
    });
  }
}
