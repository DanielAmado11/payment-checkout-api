export interface SignatureGenerator {
  generate(amountInCents: number, currency: string, reference: string): string;
}
