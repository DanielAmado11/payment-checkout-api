import { Module } from '@nestjs/common';
import { PrismaDeliveryRepository } from 'src/infrastructure/database/repositories/prisma-delivery.repository';

@Module({
  providers: [
    {
      provide: 'DeliveryRepository',
      useClass: PrismaDeliveryRepository,
    },
  ],
  exports: ['DeliveryRepository'],
})
export class DeliveryModule {}
