import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';
import { Transaction } from 'src/domain/entities/Transaction.entity';
import { TransactionStatus } from 'src/domain/enums/transaction.enum';
import type { CustomerRepository } from 'src/domain/ports/repositories/customer.repository';
import type { ProductRepository } from 'src/domain/ports/repositories/product.repository';
import type { TransactionRepository } from 'src/domain/repositories/Transaction.repository';
@Injectable()
export class CreateTransactionUseCase {
  constructor(
    @Inject('ProductRepository')
    private readonly productRepository: ProductRepository,

    @Inject('TransactionRepository')
    private readonly transactionRepository: TransactionRepository,

    @Inject('CustomerRepository')
    private readonly customerRepository: CustomerRepository,
  ) {}

  async execute(productId: string, customerId: string, quantity: number) {
    const product = await this.productRepository.findById(productId);

    if (!product) {
      throw new NotFoundException('Product not found');
    }
    if (product.stock < quantity) {
      throw new BadRequestException('Insufficient stock');
    }

    const customer = await this.customerRepository.findById(customerId);

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    const subtotal = product.price * quantity;

    const baseFee = 500;

    const deliveryFee = 1000;

    const total = subtotal + baseFee + deliveryFee;

    const transaction = new Transaction(
      randomUUID(),
      `TX-${Date.now()}`,
      customerId,
      productId,
      TransactionStatus.PENDING,
      quantity,
      subtotal,
      baseFee,
      deliveryFee,
      total,
      null,
      'cop',
      new Date(),
      new Date(),
    );

    return this.transactionRepository.create(transaction);
  }
}
