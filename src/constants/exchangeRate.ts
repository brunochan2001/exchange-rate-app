import type { RateType } from "../types/exchangeRate";

export const RATE_TYPE_TABS: { type: RateType; label: string }[] = [
  { type: "buy", label: "Compra" },
  { type: "sell", label: "Venta" },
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
    send: "USD",
    receive: "PEN",
    receiveSymbol: "S/",
  },
  sell: {
    send: "PEN",
    receive: "USD",
    receiveSymbol: "$",
  },
};
