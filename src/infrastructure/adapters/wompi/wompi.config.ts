export const wompiConfig = () => ({
  baseUrl: process.env.WOMPI_BASE_URL,
  publicKey: process.env.WOMPI_PUBLIC_KEY,
  privateKey: process.env.WOMPI_PRIVATE_KEY,
  integrityKey: process.env.WOMPI_INTEGRITY_KEY,
});
