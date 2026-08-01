import { Module } from '@nestjs/common';

import { WompiPaymentAdapter } from './wompi-payment.adapter';
import { HttpModule } from '@nestjs/axios';
import { CryptoSignatureGenerator } from 'src/infrastructure/services/crypto-signature-generator';
import { WompiClient } from './wompi.client';

@Module({
  imports: [HttpModule],
  providers: [WompiClient, WompiPaymentAdapter, CryptoSignatureGenerator],
  exports: [WompiClient, WompiPaymentAdapter],
})
export class WompiModule {}
