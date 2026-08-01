import { Controller, Post, Body, Get, Param } from '@nestjs/common';

import { CreateTransactionDto } from '../dto/create-transaction.dto';
import { CreateTransactionUseCase } from 'src/application/use-cases/transaction/create-transaction.use-case';
import { GetTransactionUseCase } from '../../application/use-cases/transaction/get-transaction.use-case';
// import { ProcessPaymentUseCase } from 'src/application/use-cases/transaction/process-payment.use-case';
import { GetAcceptanceTokensUseCase } from 'src/application/use-cases/transaction/get-acceptanceToken.use-case';

@Controller('transactions')
export class TransactionsController {
  constructor(
    private readonly createTransactionUseCase: CreateTransactionUseCase,
    private readonly getTransactionUseCase: GetTransactionUseCase,
    // private readonly processPaymentUseCase: ProcessPaymentUseCase,
    private readonly getAcceptanceTokensUseCase: GetAcceptanceTokensUseCase,
  ) {}

  @Get('acceptance-tokens')
  findOne() {
    return this.getAcceptanceTokensUseCase.execute();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.getTransactionUseCase.execute(id);
  }

  @Post()
  create(@Body() dto: CreateTransactionDto) {
    return this.createTransactionUseCase.execute(dto);
  }
}
