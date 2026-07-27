import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import type { TransactionRepository } from 'src/domain/repositories/Transaction.repository';

@Injectable()
export class GetTransactionUseCase {
  constructor(
    @Inject('TransactionRepository')
    private readonly transactionRepository: TransactionRepository,
  ) {}

  async execute(id: string) {
    const transaction = await this.transactionRepository.findById(id);

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }
}
