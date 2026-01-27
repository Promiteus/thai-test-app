export type CurrencyCode = 'THB' | 'USD' | 'EUR' | 'RUB';

export interface Currency {
  code: CurrencyCode;
  name: string;
  rate: number;
}

export const CURRENCIES: Currency[] = [
  { code: 'THB', name: 'Тайский бат', rate: 1 },
  { code: 'USD', name: 'Доллар США', rate: 0.0286 },
  { code: 'EUR', name: 'Евро', rate: 0.0263 },
  { code: 'RUB', name: 'Российский рубль', rate: 2.57 },
];

export const getCurrencySymbol = (code: CurrencyCode): string => {
  switch (code) {
    case 'THB': return '฿';
    case 'USD': return '$';
    case 'EUR': return '€';
    case 'RUB': return '₽';
    default: return '฿';
  }
};

export const convertPrice = (priceInTHB: number, targetCurrency: CurrencyCode): number => {
  const currency = CURRENCIES.find(c => c.code === targetCurrency);
  if (!currency) return priceInTHB;
  
  return priceInTHB * currency.rate;
};