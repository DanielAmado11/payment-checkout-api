import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import type { TransactionRepository } from 'src/domain/repositories/Transaction.repository';
import type { PaymentGateway } from '../../../domain/ports/repositories/payment-gateway.repostory';
import type { ProductRepository } from 'src/domain/ports/repositories/product.repository';
import { TransactionStatus } from 'src/domain/enums/transaction.enum';
import { Delivery } from 'src/domain/entities/Delivery.entity';
import { randomUUID } from 'crypto';
import { DeliveryStatus } from 'src/domain/enums/delivery.enum';
import type { DeliveryRepository } from 'src/domain/ports/repositories/delivery.repository';

@Injectable()
export class GetTransactionUseCase {
  constructor(
    @Inject('TransactionRepository')
    private readonly transactionRepository: TransactionRepository,
    @Inject('PaymentGateway')
    private readonly paymentGateway: PaymentGateway,
    @Inject('ProductRepository')
    private readonly productRepository: ProductRepository,
    @Inject('DeliveryRepository')
    private readonly deliveryRepository: DeliveryRepository,
  ) {}

  async execute(id: string) {
    const transaction = await this.transactionRepository.findById(id);

    if (!transaction || !transaction.wompiTransactionId) {
      throw new NotFoundException('Transaction not found');
    }

    if (transaction.status !== TransactionStatus.PENDING) {
      return { transaction, status: transaction.status };
    }

    const payment = await this.paymentGateway.getTransactionStatus(
      transaction.wompiTransactionId,
    );
    if (payment.status === TransactionStatus.PENDING) {
      return { transaction, status: payment.status };
    }

    if (payment.status === TransactionStatus.FAILED) {
      transaction.fail(payment.id);
      await this.transactionRepository.update(transaction);
    }

    transaction.approve(payment.id);
    // Disminuir stock y crear envío (si no se hizo antes)
    // ... crear delivery
    const delivery = new Delivery(
      randomUUID(),
      transaction.id,
      transaction.customerId,
      'address',
      'city',
      'department',
      'postalCode',
      DeliveryStatus.PENDING,
    );
    await this.deliveryRepository.create(delivery);
    await this.transactionRepository.update(transaction);
    await this.productRepository.decreaseStock(
      transaction.productId,
      transaction.quantity,
    );

    return { status: transaction.status, transaction };
  }
}
