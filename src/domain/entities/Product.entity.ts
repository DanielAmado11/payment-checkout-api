import {
  InsufficientStockError,
  InvalidProductError,
  InvalidQuantityError,
} from '../exceptions/product.error';

export class Product {
  constructor(
    public readonly id: string,
    public name: string,
    public description: string,
    public price: number,
    public stock: number,
    public imageUrl: string,
    public active: boolean,
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.name.trim()) {
      throw new InvalidProductError('Product name is required.');
    }

    if (!this.description.trim()) {
      throw new InvalidProductError('Product description is required.');
    }

    if (this.price <= 0) {
      throw new InvalidProductError('Product price must be greater than zero.');
    }

    if (this.stock < 0) {
      throw new InvalidProductError('Product stock cannot be negative.');
    }
  }

  public decreaseStock(quantity: number): void {
    if (quantity <= 0) {
      throw new InvalidQuantityError();
    }

    if (this.stock < quantity) {
      throw new InsufficientStockError();
    }

    this.stock -= quantity;
  }

  public increaseStock(quantity: number): void {
    if (quantity <= 0) {
      throw new InvalidQuantityError();
    }

    this.stock += quantity;
  }

  public hasStock(quantity = 1): boolean {
    if (quantity <= 0) {
      throw new InvalidQuantityError();
    }

    return this.stock >= quantity;
  }

  public updatePrice(price: number): void {
    if (price <= 0) {
      throw new InvalidProductError('Product price must be greater than zero.');
    }

    this.price = price;
  }

  public updateInformation(data: {
    name?: string;
    description?: string;
    image?: string;
  }): void {
    if (data.name !== undefined) {
      if (!data.name.trim()) {
        throw new InvalidProductError('Product name is required.');
      }

      this.name = data.name;
    }

    if (data.description !== undefined) {
      if (!data.description.trim()) {
        throw new InvalidProductError('Product description is required.');
      }

      this.description = data.description;
    }

    if (data.image !== undefined) {
      this.imageUrl = data.image;
    }
  }
}
