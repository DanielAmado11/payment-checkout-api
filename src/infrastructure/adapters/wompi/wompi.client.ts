// infrastructure/adapters/wompi/wompi.client.ts
import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { AcceptanceTokenResponse } from '../../../../dist/src/infrastructure/adapters/wompi/wompi.types';
import { TransactionResponse } from './wompi.types';

@Injectable()
export class WompiClient {
  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {}

  get baseUrl() {
    return this.config.getOrThrow<string>('WOMPI_BASE_URL');
  }

  get publicKey() {
    return this.config.getOrThrow<string>('WOMPI_PUBLIC_KEY');
  }

  get privateKey() {
    return this.config.getOrThrow<string>('WOMPI_PRIVATE_KEY');
  }

  get signatureKey() {
    return this.config.getOrThrow<string>('WOMPI_INTEGRITY_KEY');
  }

  // Obtener tokens de aceptación (usando llave pública)
  async getAcceptanceTokens(): Promise<AcceptanceTokenResponse> {
    const response = await firstValueFrom(
      this.http.get(`${this.baseUrl}/merchants/${this.publicKey}`),
    );
    return response;
  }

  // Tokenizar tarjeta (usando llave pública)
  async tokenizeCard(card: {
    number: string;
    expMonth: string;
    expYear: string;
    cvc: string;
    cardHolder: string;
  }) {
    const response = await firstValueFrom(
      this.http.post(
        `${this.baseUrl}/tokens/cards`,
        {
          number: card.number,
          exp_month: card.expMonth,
          exp_year: card.expYear,
          cvc: card.cvc,
          card_holder: card.cardHolder,
        },
        {
          headers: {
            Authorization: `Bearer ${this.publicKey}`,
          },
        },
      ),
    );
    return response;
  }

  // Crear transacción (usando llave privada)
  async createTransaction(body: any): Promise<TransactionResponse> {
    const response = await firstValueFrom(
      this.http.post(`${this.baseUrl}/transactions`, body, {
        headers: {
          Authorization: `Bearer ${this.privateKey}`,
        },
      }),
    );
    return response;
  }

  // Consultar transacción (usando llave privada)
  async getTransaction(id: string): Promise<TransactionResponse> {
    const response = await firstValueFrom(
      this.http.get(`${this.baseUrl}/transactions/${id}`, {
        headers: {
          Authorization: `Bearer ${this.privateKey}`,
        },
      }),
    );
    return response;
  }
}
