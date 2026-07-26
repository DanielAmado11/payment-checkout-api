import { InvalidCustomerError } from '../exceptions/curtomer.error';

export class Customer {
  constructor(
    public readonly id: string,
    public fullName: string,
    public email: string,
    public phone: string,
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.fullName.trim()) {
      throw new InvalidCustomerError('Customer name is required.');
    }

    if (!this.email.trim()) {
      throw new InvalidCustomerError('Customer email is required.');
    }

    if (!this.isValidEmail(this.email)) {
      throw new InvalidCustomerError('Customer email is invalid.');
    }

    if (!this.phone.trim()) {
      throw new InvalidCustomerError('Customer phone is required.');
    }
  }

  private isValidEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);
  }

  public updateInformation(data: {
    fullName?: string;
    email?: string;
    phone?: string;
  }): void {
    if (data.fullName !== undefined) {
      if (!data.fullName.trim()) {
        throw new InvalidCustomerError('Customer name is required.');
      }

      this.fullName = data.fullName;
    }

    if (data.email !== undefined) {
      if (!this.isValidEmail(data.email)) {
        throw new InvalidCustomerError('Customer email is invalid.');
      }

      this.email = data.email;
    }

    if (data.phone !== undefined) {
      if (!data.phone.trim()) {
        throw new InvalidCustomerError('Customer phone is required.');
      }

      this.phone = data.phone;
    }
  }
}
