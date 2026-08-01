// infrastructure/adapters/wompi/wompi-payment.adapter.ts
import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import {
  PaymentGateway,
  PaymentRequest,
  PaymentResponse,
} from 'src/domain/ports/repositories/payment-gateway.repostory';
import { WompiClient } from './wompi.client';
import { CryptoSignatureGenerator } from 'src/infrastructure/services/crypto-signature-generator';
import { TransactionStatus } from 'src/domain/enums/transaction.enum';

@Injectable()
export class WompiPaymentAdapter implements PaymentGateway {
  private readonly logger = new Logger(WompiPaymentAdapter.name);

  constructor(
    private readonly wompiClient: WompiClient,
    private readonly signatureGenerator: CryptoSignatureGenerator,
  ) {}

  async processPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      // Convertir monto a centavos[reference:24]
      const amountInCents = Math.round(Number(request.amount) * 100);

      // Generar firma de integridad
      const signature = this.signatureGenerator.generate(
        amountInCents,
        request.currency,
        request.reference,
      );

      // Construir el body
      const body = {
        amount_in_cents: amountInCents,
        currency: request.currency, // Debe ser 'COP'
        customer_email: request.customerEmail,
        reference: request.reference,
        payment_method: {
          type: 'CARD',
          token: request.cardToken,
          installments: 1,
        },
        signature: signature,
        acceptance_token: request.acceptanceToken,
        accept_personal_auth: request.acceptanceAuthToken,
      };

      // Crear la transacción
      const response = await this.wompiClient.createTransaction(body);

      // Mapear respuesta
      const transactionData = response.data.data;
      const wompiStatus = transactionData?.status || 'PENDING';

      // Mapeo de estados de Wompi
      let status: TransactionStatus;
      switch (wompiStatus) {
        case 'APPROVED':
          status = TransactionStatus.APPROVED;
          break;
        case 'DECLINED':
          status = TransactionStatus.FAILED;
          break;
        case 'PENDING':
          status = TransactionStatus.PENDING;
          break;
        default:
          status = TransactionStatus.PENDING;
      }

      return {
        id: transactionData.id,
        status,
        message: transactionData?.status_message,
        rawResponse: transactionData,
      };
    } catch (error) {
      if (error) {
        this.logger.error(
          `Error procesando pago con Wompi: ${error.message}`,
          error.response.data,
        );
      }
      throw new BadRequestException('Error processing wompi payment');
    }
  }

  // infrastructure/adapters/wompi/wompi-payment.adapter.ts
  async getTransactionStatus(
    wompiTransactionId: string,
  ): Promise<PaymentResponse> {
    try {
      const response =
        await this.wompiClient.getTransaction(wompiTransactionId);
      const data = response.data.data;
      const status = this.mapStatus(data.status);
      return {
        status,
        id: data.id,
        message: data.status_message,
        rawResponse: data,
      };
    } catch (error) {
      if (error instanceof Error) {
        this.logger.error(
          `Error obteniendo estado de transacción: ${error.message}`,
        );
      }
      throw new BadRequestException('Error al consultar el estado del pago');
    }
  }

  async getAcceptanceTokens(): Promise<any> {
    try {
      const response = await this.wompiClient.getAcceptanceTokens();
      const data = response.data;

      return {
        acceptanceToken: data.presigned_acceptance.acceptance_token,
        personalAuthToken: data.presigned_personal_data_auth.acceptance_token,
        termsUrl: data.presigned_acceptance.permalink,
        privacyUrl: data.presigned_personal_data_auth.permalink,
      };
    } catch (error) {
      if (error instanceof Error) {
        this.logger.error(
          `Error obteniendo tokens de aceptación: ${error.message}`,
          error.stack,
        );
      }
      throw new BadRequestException('Error al obtener tokens de aceptación');
    }
  }

  private mapStatus(wompiStatus: string): PaymentResponse['status'] {
    switch (wompiStatus) {
      case 'APPROVED':
        return TransactionStatus.APPROVED;
      case 'DECLINED':
        return TransactionStatus.FAILED;
      case 'PENDING':
        return TransactionStatus.PENDING;
      default:
        return TransactionStatus.PENDING;
    }
  }
}
