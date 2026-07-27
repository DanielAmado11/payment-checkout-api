import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { Customer } from '../../../domain/entities/Customer.entity';
import type { CustomerRepository } from '../../../domain/ports/repositories/customer.repository';
import { CreateCustomerDto } from '../../dto/customer.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class CreateCustomerUseCase {
  constructor(
    @Inject('CustomerRepository')
    private readonly customerRepository: CustomerRepository,
  ) {}

  async execute(dto: CreateCustomerDto): Promise<Customer> {
    const exists = await this.customerRepository.findByEmail(dto.email);

    if (exists) {
      throw new BadRequestException('Customer already exists');
    }
    const customer = new Customer(
      randomUUID(),
      dto.fullName,
      dto.email,
      dto.phone,
    );

    return this.customerRepository.create(customer);
  }
}
