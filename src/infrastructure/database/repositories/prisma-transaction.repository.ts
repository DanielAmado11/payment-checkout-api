import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { TransactionRepository } from 'src/domain/repositories/Transaction.repository';
import { Transaction } from 'src/domain/entities/Transaction.entity';
import { Transaction as PrismaTransaction } from '@prisma/client';
import { TransactionStatus } from 'src/domain/enums/transaction.enum';

@Injectable()
export class PrismaTransactionRepository implements TransactionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(transaction: Transaction): Promise<Transaction> {
    const created = await this.prisma.transaction.create({
      data: {
        id: transaction.id,
        reference: transaction.reference,
        status: transaction.status,
        quantity: transaction.quantity,
        subtotal: transaction.subtotal,
        baseFee: transaction.baseFee,
        deliveryFee: transaction.deliveryFee,
        total: transaction.total,
        wompiTransactionId: transaction.wompiTransactionId,
        customerId: transaction.customerId,
        productId: transaction.productId,
        currency: transaction.currency,
        idempotencyKey: transaction.idempotencyKey,
      },
    });

    return this.toDomain(created);
  }

  async update(transaction: Transaction): Promise<Transaction> {
    const updated = await this.prisma.transaction.update({
      where: {
        id: transaction.id,
      },
      data: {
        status: transaction.status,
        wompiTransactionId: transaction.wompiTransactionId,
        subtotal: transaction.subtotal,
        baseFee: transaction.baseFee,
        deliveryFee: transaction.deliveryFee,
        total: transaction.total,
        quantity: transaction.quantity,
      },
    });

    return this.toDomain(updated);
  }

  async findById(id: string): Promise<Transaction | null> {
    const transaction = await this.prisma.transaction.findUnique({
      where: {
        id,
      },
    });

    if (!transaction) {
      return null;
    }

    return this.toDomain(transaction);
  }

  async findByReference(reference: string): Promise<Transaction | null> {
    const transaction = await this.prisma.transaction.findUnique({
      where: {
        reference,
      },
    });

    if (!transaction) {
      return null;
    }

    return this.toDomain(transaction);
  }

  async findAll(): Promise<Transaction[]> {
    const transactions = await this.prisma.transaction.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    return transactions.map((transaction) => this.toDomain(transaction));
  }

  async findByIdempotencyKey(
    idempotencyKey: string,
  ): Promise<Transaction | null> {
    const transaction = await this.prisma.transaction.findUnique({
      where: {
        idempotencyKey,
      },
    });

    if (!transaction) {
      return null;
    }

    return this.toDomain(transaction);
  }

  private toDomain(transaction: PrismaTransaction): Transaction {
    return new Transaction(
      transaction.id,
      transaction.reference,
      transaction.customerId,
      transaction.productId,
      transaction.status as TransactionStatus,
      Number(transaction.quantity),
      Number(transaction.subtotal),
      Number(transaction.baseFee),
      Number(transaction.deliveryFee),
      Number(transaction.total),
      transaction.wompiTransactionId,
      transaction.currency,
      transaction.idempotencyKey,
      transaction.createdAt,
      transaction.updatedAt,
    );
  }
}
