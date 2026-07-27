export interface CreateTransactionDto {
  customerId: string;
  productId: string;
  quantity: number;
  baseFee: number;
  deliveryFee: number;
}
