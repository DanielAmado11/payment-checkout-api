import { TransactionStatus } from 'src/domain/enums/transaction.enum';

export interface PaymentRequest {
  amount?: number;
  reference: string;
  currency: string;
  cardToken: string;
  customerEmail: string;
  acceptanceToken: string;
  acceptanceAuthToken: string;
}

export interface PaymentResponse {
  id: string;

  status: TransactionStatus;

  message?: string;

  rawResponse: any;

  metadata?: Record<string, unknown>;
}

export interface AcceptanceTokensResponse {
  data: {
    presigned_acceptance: {
      acceptance_token: string;
      permalink: string;
    };
    presigned_personal_data_auth: {
      acceptance_token: string;
      permalink: string;
    };
  };
  meta?: {
    // campos opcionales que Wompi pueda devolver
    [key: string]: unknown;
  };
}

export interface PaymentGateway {
  processPayment(request: PaymentRequest): Promise<PaymentResponse>;
  getTransactionStatus(transactionId: string): Promise<PaymentResponse>;
  getAcceptanceTokens(): Promise<AcceptanceTokensResponse>;
}
