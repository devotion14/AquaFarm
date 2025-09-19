import { TrendingUp, TrendingDown } from "lucide-react";

export const Card = ({ title, value, icon, growth }) => {
  const GrowthIcon = growth?.direction === "up" ? TrendingUp : TrendingDown;
  const growthColor = growth?.direction === "up" ? "text-green-600" : "text-red-600";

  return (
    <div className="bg-white shadow-md border border-gray-100 p-6 rounded-2xl flex flex-col gap-3 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600">
        {icon}
      </div>
      <div>
        <h2 className="text-sm font-medium text-gray-500">{title}</h2>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      </div>
      {growth && (
        <div className={`flex items-center gap-1 text-sm ${growthColor}`}>
          <GrowthIcon className="w-4 h-4" />
          <span>{growth.percent}</span>
        </div>
      )}
    </div>
  );
};


