import { Controller, Post, Body, Get, Param } from '@nestjs/common';

import { CreateTransactionDto } from '../dto/create-transaction.dto';
import { CreateTransactionUseCase } from 'src/application/use-cases/transaction/create-transaction.use-case';
import { GetTransactionUseCase } from '../../application/use-cases/transaction/get-transaction.use-case';
import { ProcessPaymentUseCase } from 'src/application/use-cases/transaction/process-payment.use-case';
import { ProcessPaymentDto } from 'src/application/dto/payment.dto';

@Controller('transactions')
export class TransactionsController {
  constructor(
    private readonly createTransactionUseCase: CreateTransactionUseCase,
    private readonly getTransactionUseCase: GetTransactionUseCase,
    private readonly processPaymentUseCase: ProcessPaymentUseCase,
  ) {}

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.getTransactionUseCase.execute(id);
  }

  @Post()
  create(@Body() dto: CreateTransactionDto) {
    return this.createTransactionUseCase.execute(
      dto.productId,
      dto.customerId,
      Number(dto.quantity),
    );
  }

  @Post(':id/payment')
  processPayment(
    @Param('id') id: string,

    @Body() body: ProcessPaymentDto,
  ) {
    return this.processPaymentUseCase.execute(
      id,
      {
        reference: body.reference,
        currency: body.currency,
        cardToken: body.cardToken,
        customerEmail: body.customerEmail,
      },
      body.delivery,
    );
  }
}
