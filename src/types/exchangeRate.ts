export type RateType = "buy" | "sell";

export interface ExchangeRateData {
  purchase_price: number;
  sale_price: number;
  rateType: RateType;
}
