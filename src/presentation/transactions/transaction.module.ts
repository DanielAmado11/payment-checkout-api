import { Module } from '@nestjs/common';
import { TransactionsController } from './transaction.controller';
import { CreateTransactionUseCase } from '../../application/use-cases/transaction/create-transaction.use-case';
import { PrismaTransactionRepository } from '../../infrastructure/database/repositories/prisma-transaction.repository';
import { GetTransactionUseCase } from 'src/application/use-cases/transaction/get-transaction.use-case';
import { ProductModule } from '../products/Product.module';
import { WompiPaymentAdapter } from 'src/infrastructure/adapters/wompi/wompi-payment.adapter';
import { CustomerModule } from '../customers/customer.module';
import { ProcessPaymentUseCase } from 'src/application/use-cases/transaction/process-payment.use-case';
import { DeliveryModule } from '../delivery/delivery.module';
import { WompiModule } from 'src/infrastructure/adapters/wompi/wompi.module';

@Module({
  controllers: [TransactionsController],

  providers: [
    CreateTransactionUseCase,
    GetTransactionUseCase,
    ProcessPaymentUseCase,
    {
      provide: 'TransactionRepository',
      useClass: PrismaTransactionRepository,
    },
    {
      provide: 'PaymentGateway',
      useClass: WompiPaymentAdapter,
    },
  ],
  imports: [ProductModule, CustomerModule, DeliveryModule, WompiModule],
})
export class TransactionModule {}
