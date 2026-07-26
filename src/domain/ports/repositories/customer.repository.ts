import { Customer } from 'src/domain/entities/customer';

export interface CustomerRepository {
  create(customer: Customer): Promise<Customer>;

  findById(id: string): Promise<Customer | null>;
}
