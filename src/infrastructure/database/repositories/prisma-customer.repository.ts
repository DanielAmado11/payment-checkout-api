import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { Customer } from '../../../domain/entities/Customer.entity';

import type { CustomerRepository } from '../../../domain/ports/repositories/customer.repository';

@Injectable()
export class PrismaCustomerRepository implements CustomerRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(customer: Customer): Promise<Customer> {
    const result = await this.prisma.customer.create({
      data: {
        id: customer.id,
        fullName: customer.fullName,
        email: customer.email,
        phone: customer.phone,
      },
    });

    return new Customer(result.id, result.fullName, result.email, result.phone);
  }

  async findById(id: string): Promise<Customer | null> {
    const customer = await this.prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) return null;

    return new Customer(
      customer.id,
      customer.fullName,
      customer.email,
      customer.phone,
    );
  }

  async findByEmail(email: string): Promise<Customer | null> {
    const customer = await this.prisma.customer.findUnique({
      where: { email },
    });

    if (!customer) return null;

    return new Customer(
      customer.id,
      customer.fullName,
      customer.email,
      customer.phone,
    );
  }
}
