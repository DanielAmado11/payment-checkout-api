import { DeliveryStatus } from '../enums/delivery.enum';
import { InvalidDeliveryError } from '../exceptions/delivery.error';

export class Delivery {
  constructor(
    public readonly id: string,
    public transactionId: string,
    public customerId: string,
    public address: string,
    public city: string,
    public department: string,
    public postalCode: string,
    public status: DeliveryStatus,
    public creratedAt?: Date,
    public updatedAt?: Date,
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.customerId.trim()) {
      throw new InvalidDeliveryError('Customer id is required.');
    }

    if (!this.address.trim()) {
      throw new InvalidDeliveryError('Address is required.');
    }

    if (!this.city.trim()) {
      throw new InvalidDeliveryError('City is required.');
    }

    if (!this.department.trim()) {
      throw new InvalidDeliveryError('Department is required.');
    }

    if (!this.postalCode.trim()) {
      throw new InvalidDeliveryError('Postal code is required.');
    }
  }

  public updateAddress(data: {
    address?: string;
    city?: string;
    department?: string;
    postalCode?: string;
  }): void {
    if (data.address !== undefined) {
      if (!data.address.trim()) {
        throw new InvalidDeliveryError('Address is required.');
      }

      this.address = data.address;
    }

    if (data.city !== undefined) {
      if (!data.city.trim()) {
        throw new InvalidDeliveryError('City is required.');
      }

      this.city = data.city;
    }

    if (data.department !== undefined) {
      if (!data.department.trim()) {
        throw new InvalidDeliveryError('Department is required.');
      }

      this.department = data.department;
    }

    if (data.postalCode !== undefined) {
      if (!data.postalCode.trim()) {
        throw new InvalidDeliveryError('Postal code is required.');
      }

      this.postalCode = data.postalCode;
    }
  }
}
