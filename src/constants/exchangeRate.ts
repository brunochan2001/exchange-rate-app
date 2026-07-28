import type { RateType } from "../types/exchangeRate";

export const RATE_TYPE_TABS: { type: RateType; label: string }[] = [
  { type: "buy", label: "Dólar compra" },
  { type: "sell", label: "Dólar venta" },
];

export const CURRENCY_BY_RATE_TYPE: Record<
  RateType,
  {
    send: string;
    receive: string;
    receiveSymbol: string;
  }
> = {
  buy: {
    send: "Dólares",
    receive: "Soles",
    receiveSymbol: "S/",
  },
  sell: {
    send: "Soles",
    receive: "Dólares",
    receiveSymbol: "$",
  },
};
