export interface AcceptanceTokenResponse {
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
}

export interface CardTokenResponse {
  data: {
    id: string;
  };
}

export interface TransactionResponse {
  data: {
    id: string;

    status: 'PENDING' | 'APPROVED' | 'DECLINED' | 'ERROR';

    reference: string;

    status_message: string;
  };
}
