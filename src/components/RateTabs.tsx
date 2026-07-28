import type { RateType } from "../types/exchangeRate";
import { RATE_TYPE_TABS } from "../constants/exchangeRate";

interface RateTabsProps {
  buy: number;
  sell: number;
  rateType: RateType;
  onChange: (type: RateType) => void;
}

export const RateTabs = ({ buy, sell, rateType, onChange }: RateTabsProps) => {
  // Agrupa buy y sell para acceder al valor según el tipo activo
  const values: Record<RateType, number> = { buy, sell };

  return (
    <div className="flex gap-1 bg-slate-200 rounded-lg p-1 ">
      {RATE_TYPE_TABS.map(({ type, label }) => {
        const isActive = rateType === type;

        return (
          <button
            key={type}
            type="button"
            onClick={() => onChange(type)}
            className={`flex-1 rounded-lg px-4 py-2 text-center cursor-pointer hover:bg-white ${
              isActive ? "bg-white" : ""
            }`}
          >
            <p className="text-xs font-medium text-slate-500">{label}</p>
            <p className="text-sm font-bold text-slate-900">
              S/ {values[type]}
            </p>
          </button>
        );
      })}
    </div>
  );
};
