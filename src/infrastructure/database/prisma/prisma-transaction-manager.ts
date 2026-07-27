import { Injectable } from '@nestjs/common';
import { TransactionManager } from 'src/domain/ports/adapters/transaction-manager';
import { PrismaService } from './prisma.service';

@Injectable()
export class PrismaTransactionManager implements TransactionManager {
  constructor(private readonly prisma: PrismaService) {}

  async execute<T>(callback: () => Promise<T>): Promise<T> {
    return this.prisma.$transaction(async () => {
      return callback();
    });
  }
}
