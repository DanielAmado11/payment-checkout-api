import { Module } from '@nestjs/common';

import { WompiPaymentAdapter } from './wompi-payment.adapter';
import { HttpModule } from '@nestjs/axios';
import { CryptoSignatureGenerator } from 'src/infrastructure/services/crypto-signature-generator';

@Module({
  imports: [HttpModule, CryptoSignatureGenerator],
  providers: [WompiPaymentAdapter],
  exports: [WompiPaymentAdapter],
})
export class WompiModule {}
