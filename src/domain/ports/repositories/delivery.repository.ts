import { Delivery } from 'src/domain/entities/Delivery.entity';

export interface DeliveryRepository {
  create(delivery: Delivery): Promise<Delivery>;
}
