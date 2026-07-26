interface PaymentRequest {
  amount: number;
  currency: string;
  cardToken: string;
  customerEmail: string;
  reference: string;
}

interface PaymentResponse {
  transactionId: string;

  status: 'APPROVED' | 'DECLINED' | 'PENDING';

  message?: string;
}

export interface PaymentGateway {
  processPayment(request: PaymentRequest): Promise<PaymentResponse>;
}
