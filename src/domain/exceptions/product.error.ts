import { DomainError } from './domain.error';

export class InsufficientStockError extends DomainError {
  constructor() {
    super('Insufficient stock.');
  }
}

export class InvalidProductError extends DomainError {
  constructor(message: string) {
    super(message);
  }
}

export class InvalidQuantityError extends DomainError {
  constructor() {
    super('Quantity must be greater than zero.');
  }
}
