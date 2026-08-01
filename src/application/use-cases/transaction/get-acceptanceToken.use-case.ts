import { Injectable } from '@nestjs/common';
import { WompiClient } from 'src/infrastructure/adapters/wompi/wompi.client';

// application/use-cases/payment/get-acceptance-tokens.use-case.ts
@Injectable()
export class GetAcceptanceTokensUseCase {
  constructor(private readonly wompiClient: WompiClient) {}
  async execute() {
    const data = await this.wompiClient.getAcceptanceTokens();
    return {
      acceptanceToken: data.data.presigned_acceptance.acceptance_token,
      personalAuthToken:
        data.data.presigned_personal_data_auth.acceptance_token,
      termsUrl: data.data.presigned_acceptance.permalink,
      privacyUrl: data.data.presigned_personal_data_auth.permalink,
    };
  }
}
