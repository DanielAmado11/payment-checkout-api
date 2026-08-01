import { Transaction } from 'src/domain/entities/Transaction.entity';

export interface TransactionRepository {
  create(transaction: Transaction): Promise<Transaction>;

  update(transaction: Transaction): Promise<Transaction>;

  findById(id: string): Promise<Transaction | null>;

  findByReference(reference: string): Promise<Transaction | null>;
  findByIdempotencyKey(key: string): Promise<Transaction | null>;
}
