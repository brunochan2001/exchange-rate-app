import React, { useState } from "react";
import { useAppSelector } from "../redux/hooks";
import { RateTabs } from "../components/RateTabs";
import { RateInputs } from "../components/RateInputs";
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
    <div className="flex flex-col gap-8 w-full md:flex-row md:items-center md:justify-center md:gap-40">
      <div className="flex flex-col gap-3 max-w-[213px] mx-auto md:max-w-[342px] md:mx-0">
        <p className="font-medium text-2xl leading-[105%] tracking-normal text-center text-white md:text-5xl md:text-left">
          El mejor tipo de cambio
        </p>
        <p className="font-normal text-sm leading-none tracking-normal text-center text-white md:text-2xl md:text-left">
          para cambiar dólares y soles online en Perú
        </p>
      </div>
      <div className="bg-white rounded-2xl w-full md:max-w-[386px]">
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
