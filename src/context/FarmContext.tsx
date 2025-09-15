import { createContext, useState} from "react";
import type { ReactNode } from "react";
import type { Farm, FarmContextType } from "./types";

// eslint-disable-next-line react-refresh/only-export-components
export const FarmContext = createContext<FarmContextType | null>(null);

export const FarmProvider = ({ children }: { children: ReactNode }) => {
  const [farms, setFarms] = useState<Farm[]>([
    {
      id: 1,
      name: "Rufiji Fish Farm",
      location: "Rufiji, Tanzania",
      cages: 12,
      fishType: "Tilapia",
      stock: 800,
      harvested: "200 kg",
      status: "active",
      lastUpdate: "2 hours ago",
    },
    {
      id: 2,
      name: "Mwanza Tilapia Farm",
      location: "Mwanza, Tanzania",
      cages: 8,
      fishType: "Tilapia",
      stock: 650,
      harvested: "150 kg",
      status: "active",
      lastUpdate: "1 day ago",
    },
  ]);

  const addFarm = (farm: Omit<Farm, "id">) => {
    setFarms((prev) => [...prev, { ...farm, id: prev.length + 1 }]);
  };

  return <FarmContext.Provider value={{ farms, addFarm }}>{children}</FarmContext.Provider>;
};
