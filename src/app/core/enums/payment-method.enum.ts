export const PAYMENT_METHODS = [
  'Espèces',
  'Paypal',
  'WERO',
  'Crédit',
] as const;

export type PaymentMethod = typeof PAYMENT_METHODS[number];