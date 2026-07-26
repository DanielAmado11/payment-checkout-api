import { DomainError } from './domain.error';

export class InvalidDeliveryError extends DomainError {
  constructor(message: string) {
    super(message);
  }
}
