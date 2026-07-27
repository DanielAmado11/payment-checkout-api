// infrastructure/adapters/wompi/wompi-payment.adapter.ts
import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import {
  PaymentGateway,
  PaymentRequest,
  PaymentResponse,
} from 'src/domain/ports/repositories/payment-gateway.repostory';
import { WompiClient } from './wompi.client';
import type { SignatureGenerator } from 'src/domain/services/signature-generator';

@Injectable()
export class WompiPaymentAdapter implements PaymentGateway {
  private readonly logger = new Logger(WompiPaymentAdapter.name);

  constructor(
    private readonly wompiClient: WompiClient,
    private readonly signatureGenerator: SignatureGenerator,
  ) {}

  async processPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      // 1. Obtener tokens de aceptación[reference:22]
      const merchantData = await this.wompiClient.getAcceptanceTokens();

      // Extraer los tokens de aceptación[reference:23]
      const acceptanceToken =
        merchantData.data?.presigned_acceptance?.acceptance_token;
      const personalAuthToken =
        merchantData.data?.presigned_personal_data_auth?.acceptance_token;

      if (!acceptanceToken || !personalAuthToken) {
        throw new Error('No se pudieron obtener los tokens de aceptación');
      }

      // 2. Convertir monto a centavos[reference:24]
      const amountInCents = Math.round(Number(request.amount) * 100);

      // 3. Generar firma de integridad[reference:25][reference:26]
      const signature = this.signatureGenerator.generate(
        amountInCents,
        request.currency,
        request.reference,
      );

      // 4. Construir el body según documentación[reference:27]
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
        acceptance_token: acceptanceToken,
        accept_personal_auth: personalAuthToken, // 🔑 NUEVO: segundo token obligatorio[reference:28]
        // Opcional: ip, customer_data, redirect_url[reference:29]
      };

      this.logger.debug(`Creando transacción Wompi: ${JSON.stringify(body)}`);

      // 5. Crear la transacción[reference:30]
      const response = await this.wompiClient.createTransaction(body);

      // 6. Mapear respuesta[reference:31]
      const transactionData = response.data;
      const wompiStatus = transactionData?.status || 'PENDING';

      // Mapeo de estados de Wompi[reference:32]
      let status: PaymentResponse['status'];
      switch (wompiStatus) {
        case 'APPROVED':
          status = 'APPROVED';
          break;
        case 'DECLINED':
          status = 'DECLINED';
          break;
        case 'PENDING':
          status = 'PENDING';
          break;
        default:
          status = 'PENDING';
      }

      return {
        status,
        transactionId: transactionData?.id,
        message: transactionData?.status_message,
        // Guardar datos adicionales para polling
        rawResponse: transactionData,
      };
    } catch (error) {
      if (error instanceof Error) {
        this.logger.error(
          `Error procesando pago con Wompi: ${error.message}`,
          error.stack,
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
      const data = response.data;

      const status = this.mapStatus(data.status);
      return {
        status,
        transactionId: data.id,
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

  private mapStatus(wompiStatus: string): PaymentResponse['status'] {
    switch (wompiStatus) {
      case 'APPROVED':
        return 'APPROVED';
      case 'DECLINED':
        return 'DECLINED';
      case 'PENDING':
        return 'PENDING';
      default:
        return 'PENDING';
    }
  }
}
