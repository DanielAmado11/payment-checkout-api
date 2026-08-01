import { TransactionStatus } from '../enums/transaction.enum';
import { InvalidTransactionError } from '../exceptions/transaction.error';

export class Transaction {
  constructor(
    public readonly id: string,
    public readonly reference: string,
    public customerId: string,
    public productId: string,
    public status: TransactionStatus,
    public quantity: number,
    public subtotal: number,
    public baseFee: number,
    public deliveryFee: number,
    public total: number,
    public wompiTransactionId: string | null,
    public currency: string,
    public idempotencyKey: string,
    public createdAt: Date,
    public updatedAt: Date,
    public accaptanceToken?: string,
    public personalAuthToken?: string,
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.reference.trim()) {
      throw new InvalidTransactionError('Transaction reference is required.');
    }

    if (!this.customerId.trim()) {
      throw new InvalidTransactionError('Customer id is required.');
    }

    if (!this.productId.trim()) {
      throw new InvalidTransactionError('Product id is required.');
    }

    if (this.subtotal < 0) {
      throw new InvalidTransactionError('Subtotal cannot be negative.');
    }

    if (this.baseFee < 0) {
      throw new InvalidTransactionError('Base fee cannot be negative.');
    }

    if (this.deliveryFee < 0) {
      throw new InvalidTransactionError('Delivery fee cannot be negative.');
    }

    if (this.total <= 0) {
      throw new InvalidTransactionError(
        'Total amount must be greater than zero.',
      );
    }
  }

  public approve(wompiTransactionId: string): void {
    if (!wompiTransactionId.trim()) {
      throw new InvalidTransactionError('Wompi transaction id is required.');
    }

    this.status = TransactionStatus.APPROVED;
    this.wompiTransactionId = wompiTransactionId;
    this.updatedAt = new Date();
  }

  public fail(wompiTransactionId?: string): void {
    this.status = TransactionStatus.FAILED;

    if (wompiTransactionId) {
      this.wompiTransactionId = wompiTransactionId;
    }

    this.updatedAt = new Date();
  }

  public markAsPending(): void {
    this.status = TransactionStatus.PENDING;
    this.updatedAt = new Date();
  }

  public calculateTotal(): number {
    return this.subtotal + this.baseFee + this.deliveryFee;
  }

  public updateTotal(): void {
    this.total = this.calculateTotal();
    this.updatedAt = new Date();
  }
}
