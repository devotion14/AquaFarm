import type { ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export const Card = ({
  title,
  value,
  icon,
  growth,
}: {
  title: string;
  value: string;
  icon: ReactNode;
  growth?: { percent: string; direction: "up" | "down" };
}) => {
  const GrowthIcon = growth?.direction === "up" ? TrendingUp : TrendingDown;
  const growthColor = growth?.direction === "up" ? "text-green-600" : "text-red-600";

  return (
    <div className="bg-white shadow-card p-4 rounded flex items-center gap-4 hover:shadow-elevated transition-all">
      <div className="p-2 bg-primary text-white rounded">{icon}</div>
      <div className="flex-1">
        <h2 className="text-sm text-accent">{title}</h2>
        <p className="text-lg font-bold text-foreground">{value}</p>
        {growth && (
          <div className={`flex items-center gap-1 text-sm ${growthColor}`}>
            <GrowthIcon className="w-4 h-4" />
            <span>{growth.percent}</span>
          </div>
        )}
      </div>
    </div>
  );
};