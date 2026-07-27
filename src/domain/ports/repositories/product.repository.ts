import { Product } from 'src/domain/entities/Product.entity';

export interface ProductRepository {
  findAll(): Promise<Product[]>;

  findById(id: string): Promise<Product | null>;

  save(product: Product): Promise<Product>;

  update(product: Product): Promise<Product>;

  decreaseStock(productId: string, quantity: number): Promise<void>;
}
