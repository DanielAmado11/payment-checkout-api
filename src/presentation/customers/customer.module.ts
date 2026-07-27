import { Module } from '@nestjs/common';
import { PrismaCustomerRepository } from '../../infrastructure/database/repositories/prisma-customer.repository';
import { CustomersController } from './customer.controller';
import { CreateCustomerUseCase } from 'src/application/use-cases/customer/create-customer.use-case';

@Module({
  controllers: [CustomersController],
  providers: [
    CreateCustomerUseCase,
    {
      provide: 'CustomerRepository',
      useClass: PrismaCustomerRepository,
    },
  ],
  exports: ['CustomerRepository'],
})
export class CustomerModule {}
