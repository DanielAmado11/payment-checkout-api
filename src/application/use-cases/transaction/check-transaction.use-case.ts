// application/use-cases/transaction/check-transaction-status.use-case.ts
import { Injectable, Logger, NotFoundException, Inject } from '@nestjs/common';
import type { PaymentGateway } from 'src/domain/ports/repositories/payment-gateway.repostory';
import type { TransactionRepository } from 'src/domain/repositories/Transaction.repository';
import type { ProductRepository } from 'src/domain/ports/repositories/product.repository';
import type { DeliveryRepository } from 'src/domain/ports/repositories/delivery.repository';
import { DeliveryStatus } from 'src/domain/enums/delivery.enum';
import { TransactionStatus } from 'src/domain/enums/transaction.enum';
import { Delivery } from 'src/domain/entities/Delivery.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class CheckTransactionStatusUseCase {
  private readonly logger = new Logger(CheckTransactionStatusUseCase.name);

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

  async execute(transactionId: string, wompiTransactionId: string) {
    // 1. Obtener la transacción local
    const transaction =
      await this.transactionRepository.findById(transactionId);
    if (!transaction) {
      throw new NotFoundException(`Transaction ${transactionId} not found`);
    }

    // 2. Consultar estado en Wompi a través del puerto
    const paymentStatus =
      await this.paymentGateway.getTransactionStatus(wompiTransactionId);

    this.logger.log(
      `Estado de transacción ${transactionId}: ${paymentStatus.status}`,
    );

    // 3. Si ya está en un estado final, no hacer nada
    if (
      transaction.status === TransactionStatus.APPROVED ||
      transaction.status === TransactionStatus.FAILED
    ) {
      return { transaction, status: transaction.status };
    }

    // 4. Procesar según estado
    if (paymentStatus.status === 'APPROVED') {
      transaction.approve(wompiTransactionId);

      // Disminuir stock
      await this.productRepository.decreaseStock(
        transaction.productId,
        transaction.quantity,
      );

      // Crear envío
      // Aquí necesitas obtener los datos de entrega desde la transacción o de otro lugar
      // Por simplicidad, asumo que los tienes en la transacción o en un repositorio de delivery
      // Si no, deberías recuperarlos de algún lado.
      const delivery = new Delivery(
        randomUUID(),
        transaction.id,
        transaction.customerId,
        'address', // deberías obtener estos datos de la transacción
        'city',
        'department',
        'postalCode',
        DeliveryStatus.PENDING,
      );
      await this.deliveryRepository.create(delivery);
    } else if (paymentStatus.status === 'DECLINED') {
      transaction.fail(wompiTransactionId);
    } else if (paymentStatus.status === 'PENDING') {
      // La transacción sigue pendiente, no hacemos nada
      this.logger.log(`Transacción ${transactionId} sigue en estado PENDING`);
      return { transaction, status: paymentStatus.status };
    }

    // 5. Guardar cambios
    await this.transactionRepository.update(transaction);

    return {
      transaction,
      status: transaction.status,
    };
  }
}
