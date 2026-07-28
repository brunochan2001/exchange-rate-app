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
    <div className="flex border-b border-[#E7E7ED] px-4 pt-4">
      {RATE_TYPE_TABS.map(({ type, label }) => {
        const isActive = rateType === type;

        return (
          <button
            key={type}
            type="button"
            onClick={() => onChange(type)}
            className={`flex-1 px-4 py-2 text-center cursor-pointer ${
              isActive
                ? "text-[#6e46e6] border-b border-[#6e46e6]"
                : "text-gray-500"
            }`}
          >
            <p className="text-xs font-medium">{label}</p>
            <p className="text-sm font-bold">S/ {values[type]}</p>
          </button>
        );
      })}
    </div>
  );
};
