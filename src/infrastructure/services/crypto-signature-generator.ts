import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';
import { SignatureGenerator } from 'src/domain/services/signature-generator';

@Injectable()
export class CryptoSignatureGenerator implements SignatureGenerator {
  constructor(private readonly config: ConfigService) {}

  generate(amountInCents: number, currency: string, reference: string): string {
    const integrityKey = this.config.getOrThrow<string>('WOMPI_INTEGRITY_KEY');
    const payload = `${amountInCents}${currency}${reference}${integrityKey}`;
    return crypto.createHash('sha256').update(payload).digest('hex');
  }
}
