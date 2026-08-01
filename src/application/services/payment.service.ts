// application/services/payment.service.ts

import { Inject, Injectable } from '@nestjs/common';
import type { SignatureGenerator } from 'src/domain/services/signature-generator';

@Injectable()
export class PaymentService {
  constructor(
    @Inject('SignatureGenerator')
    private readonly signatureGenerator: SignatureGenerator,
  ) {}

  generateSignature(
    amount: number,
    currency: string,
    reference: string,
  ): string {
    const amountInCents = Math.round(amount * 100);

    return this.signatureGenerator.generate(amountInCents, currency, reference);
  }
}
