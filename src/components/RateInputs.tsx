import { FiRepeat } from "react-icons/fi";
import { useMemo, useState } from "react";
import type { RateType } from "../types/exchangeRate";
import { CURRENCY_BY_RATE_TYPE } from "../constants/exchangeRate";

interface RateInputsProps {
  buy: number;
  sell: number;
  rateType: RateType;
  onToggle: () => void;
}

export const RateInputs = ({
  buy,
  sell,
  rateType,
  onToggle,
}: RateInputsProps) => {
  const [amount, setAmount] = useState("100.00");

  // Usamos la tasa de compra o venta según lo que esté seleccionado
  const rate = rateType === "buy" ? buy : sell;

  // Textos y símbolo de la moneda que corresponde mostrar
  const { send, receive, receiveSymbol } = CURRENCY_BY_RATE_TYPE[rateType];

  // Da formato con comas y 2 decimales (ej: 1234.5 -> "1,234.50")
  const formatCurrency = (value: number): string => {
    return value.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const handleAmountChange = (value: string) => {
    // Tratamos los dígitos como centavos, así el usuario no tiene que escribir el punto
    const digitsOnly = value.replace(/\D/g, "");
    const numericValue = parseInt(digitsOnly || "0", 10) / 100;
    setAmount(formatCurrency(numericValue));
  };

  // Calcula cuánto recibe el usuario según el monto y la tasa actual
  const convertedAmount = useMemo(() => {
    const numericAmount = parseFloat(amount.replace(/,/g, "") || "0");
    // En compra multiplicamos y en venta dividimos,
    const result =
      rateType === "buy" ? numericAmount * rate : numericAmount / rate;
    return formatCurrency(result);
  }, [amount, rate, rateType]);

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="relative flex  flex-col gap-4">
        <div className="border border-[#6e46e6] rounded-xl px-4 py-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#6E46E6] text-sm">{send}</span>
            <div className="flex flex-col items-end">
              <p className="text-slate-400 text-xs font-medium">Envía</p>
              <input
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                className="text-right font-bold text-[#3D3D67] text-base w-28 outline-none bg-transparent"
                placeholder="0.00"
              />
            </div>
          </div>
        </div>
        <button
          onClick={onToggle}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-9 w-9 rounded-full bg-[#6e46e6] flex items-center justify-center cursor-pointer"
          aria-label="Intercambiar moneda"
        >
          <FiRepeat className="text-white text-lg" />
        </button>
        <div className="border border-[#6e46e6] rounded-xl px-4 py-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#6E46E6] text-sm">
              {receive}
            </span>
            <div className="flex flex-col items-end">
              <p className="text-slate-400 text-xs font-medium">Recibe</p>
              <span className="font-bold text-[#3D3D67] text-base">
                {receiveSymbol} {convertedAmount}
              </span>
            </div>
          </div>
        </div>
      </div>
      <button className="bg-[#4A28AF] px-4 py-3 rounded-2xl">
        <p className="text-white">Iniciar operación</p>
      </button>
    </div>
  );
};
