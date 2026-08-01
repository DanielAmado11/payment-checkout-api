import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';
import { CreateTransactionDto } from 'src/application/dto/payment.dto';
import { Customer } from 'src/domain/entities/Customer.entity';
import { Transaction } from 'src/domain/entities/Transaction.entity';
import { TransactionStatus } from 'src/domain/enums/transaction.enum';
import type { CustomerRepository } from 'src/domain/ports/repositories/customer.repository';
import {
  type PaymentGateway,
  PaymentResponse,
} from 'src/domain/ports/repositories/payment-gateway.repostory';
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

    @Inject('PaymentGateway')
    private readonly paymentGateway: PaymentGateway,
  ) {}

  async execute(dto: CreateTransactionDto): Promise<Transaction> {
    const product = await this.productRepository.findById(dto.productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    if (product.stock < dto.quantity) {
      throw new BadRequestException('Insufficient stock');
    }

    const subtotal = product.price * dto.quantity;
    const baseFee = 500;
    const deliveryFee = 1000;
    const total = subtotal + baseFee + deliveryFee;

    let customer = await this.customerRepository.findByEmail(dto.email);
    if (!customer) {
      customer = new Customer(randomUUID(), dto.fullName, dto.email, '317');
      await this.customerRepository.create(customer);
    }

    let transaction = await this.transactionRepository.findByIdempotencyKey(
      dto.idempotencyKey,
    );
    if (transaction) {
      return transaction;
    }

    transaction = new Transaction(
      randomUUID(),
      `TX-${Date.now()}`,
      customer.id,
      product.id,
      TransactionStatus.PENDING,
      dto.quantity,
      subtotal,
      baseFee,
      deliveryFee,
      total,
      null,
      'COP',
      dto.idempotencyKey,
      new Date(),
      new Date(),
    );
    await this.transactionRepository.create(transaction);

    let paymentResponse: PaymentResponse;
    try {
      paymentResponse = await this.paymentGateway.processPayment({
        amount: transaction.total,
        reference: transaction.reference,
        currency: transaction.currency || 'COP',
        cardToken: dto.cardToken,
        customerEmail: customer.email,
        acceptanceToken: dto.acceptanceToken,
        acceptanceAuthToken: dto.acceptanceAuthToken,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new BadRequestException(
          `Payment processing failed: ${error.message}`,
        );
      }
      throw new BadRequestException('Payment processing failed');
    }

    transaction.wompiTransactionId = paymentResponse.id;
    transaction.status = paymentResponse.status;

    await this.transactionRepository.update(transaction);

    return transaction;
  }
}
