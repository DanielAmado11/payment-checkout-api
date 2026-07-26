import { DomainError } from './domain.error';

export class InvalidTransactionError extends DomainError {
  constructor(message: string) {
    super(message);
  }
}
