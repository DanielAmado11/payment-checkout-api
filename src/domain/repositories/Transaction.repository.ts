import { Transaction } from '../entities/Transaction.entity';

export interface TransactionRepository {
  create(transaction: Transaction): Promise<Transaction>;
  update(transaction: Transaction): Promise<Transaction>;
  findById(id: string): Promise<Transaction | null>;
  findByReference(reference: string): Promise<Transaction | null>;
  findAll(): Promise<Transaction[]>;
  findByIdempotencyKey(key: string): Promise<Transaction | null>;
}
