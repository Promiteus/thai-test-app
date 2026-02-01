export type CurrencyCode = 'THB' | 'USD' | 'EUR' | 'RUB';

export interface Currency {
  code: CurrencyCode;
  label: string;
  value: number;
}

export const CURRENCIES: Currency[] = [
  { code: 'THB', label: '🇹🇭  Тайский бат', value: 1 },
  { code: 'USD', label: '🇺🇸  Доллар США', value: 0.0286 },
  { code: 'EUR', label: '🇪🇺  Евро', value: 0.0263 },
  { code: 'RUB', label: '🇷🇺  Российский рубль', value: 2.57 },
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

export const convertPrice = (priceInTHB: number, targetCurrency: CurrencyCode, rate: number): string => {
  const symbol = getCurrencySymbol(targetCurrency);  
  return `${symbol} ${roundPrice((priceInTHB * rate).toString())}`;
};

export function roundPrice(price: string): string {
  const input: string = "49895,56678";

  const [integerPart, decimalPart]: string[] = input.split(',');
  const roundedDecimal: string = (parseFloat(`0.${decimalPart}`) * 100).toFixed(0).padStart(2, '0');

  return`${integerPart},${roundedDecimal}`;
}