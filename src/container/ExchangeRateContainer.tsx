import { useState } from "react";
import { useAppSelector } from "../redux/hooks";
import { RateTabs } from "../components/RateTabs";
import { RateInputs } from "../components/RateInputs";
import { RateHeader } from "../components/RateHeader";
import { useExchangeRate } from "../hooks/useExchangeRate";

export const ExchangeRateContainer = () => {
  useExchangeRate(); // inicia el listener y llena el store

  const [rateType, setRateType] = useState<"buy" | "sell">("buy");
  const { data, loading } = useAppSelector((state) => state.exchangeRate);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-10">
        <div className="h-8 w-8 border-4 border-slate-200 border-t-emerald-600 rounded-full animate-spin" />
        <p className="text-slate-400 text-sm">Cargando tipo de cambio...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <p className="text-slate-400 text-sm text-center">
        No hay datos disponibles
      </p>
    );
  }

  // Invierte el tipo actual,
  const toggleRateType = () => {
    setRateType((prev) => (prev === "buy" ? "sell" : "buy"));
  };

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-4">
      <div className="flex flex-col gap-4">
        <RateHeader />
        <RateTabs
          buy={data.purchase_price}
          sell={data.sale_price}
          rateType={rateType}
          onChange={setRateType}
        />
        <RateInputs
          buy={data.purchase_price}
          sell={data.sale_price}
          rateType={rateType}
          onToggle={toggleRateType}
        />
      </div>
    </div>
  );
};
