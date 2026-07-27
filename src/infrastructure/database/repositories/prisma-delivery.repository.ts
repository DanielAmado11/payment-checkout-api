import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { DeliveryRepository } from 'src/domain/ports/repositories/delivery.repository';
import { Delivery } from 'src/domain/entities/Delivery.entity';
import { DeliveryStatus } from 'src/domain/enums/delivery.enum';
import { Delivery as PrismaDelivery } from '@prisma/client';

@Injectable()
export class PrismaDeliveryRepository implements DeliveryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(delivery: Delivery): Promise<Delivery> {
    const result = await this.prisma.delivery.create({
      data: {
        id: delivery.id,
        transactionId: delivery.transactionId,
        address: delivery.address,
        customerId: delivery.customerId,
        city: delivery.city,
        department: delivery.department,
        postalCode: delivery.postalCode,
        status: delivery.status,
      },
    });

    return this.toDomain(result);
  }

  async findById(id: string) {
    const delivery = await this.prisma.delivery.findUnique({
      where: { id },
    });

    if (!delivery) {
      return null;
    }

    return this.toDomain(delivery);
  }

  async findByTransactionId(transactionId: string) {
    const delivery = await this.prisma.delivery.findUnique({
      where: { transactionId },
    });

    if (!delivery) {
      return null;
    }

    return this.toDomain(delivery);
  }

  async update(delivery: Delivery) {
    const result = await this.prisma.delivery.update({
      where: {
        id: delivery.id,
      },

      data: {
        address: delivery.address,
        city: delivery.city,
        department: delivery.department,
        postalCode: delivery.postalCode,
        status: delivery.status,
      },
    });

    return this.toDomain(result);
  }

  private toDomain(delivery: PrismaDelivery): Delivery {
    return new Delivery(
      delivery.id,
      delivery.transactionId,
      delivery.customerId,
      delivery.address,
      delivery.city,
      delivery.department,
      delivery.postalCode,
      delivery.status as DeliveryStatus,
      delivery.createdAt,
      delivery.updatedAt,
    );
  }
}
