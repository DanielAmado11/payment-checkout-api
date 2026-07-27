export interface PaymentRequest {
  amount?: number;
  reference: string;
  currency: string;
  cardToken: string;
  customerEmail: string;
}

export interface PaymentResponse {
  transactionId: string;

  status: 'APPROVED' | 'DECLINED' | 'PENDING';

  message?: string;

  rawResponse: any;
}

export interface PaymentGateway {
  processPayment(request: PaymentRequest): Promise<PaymentResponse>;
  getTransactionStatus(transactionId: string): Promise<PaymentResponse>;
}
