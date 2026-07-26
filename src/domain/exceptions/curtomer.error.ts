import { DomainError } from './domain.error';

export class InvalidCustomerError extends DomainError {
  constructor(message: string) {
    super(message);
  }
}
