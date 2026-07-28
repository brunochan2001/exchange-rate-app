import { FaTrophy } from "react-icons/fa";

export const RateHeader = () => {
  return (
    <div className="flex items-center justify-center gap-2">
      <FaTrophy className="text-amber-400 text-lg" />
      <p className="text-xs font-medium">
        Cambia al instante con todos los bancos en Perú
      </p>
    </div>
  );
};
