export type Farm = {
  id: number;
  name: string;
  location: string;
  cages: number;
  fishType: string;
  stock: number;
  harvested: string;
  status: string;
  lastUpdate?: string;
  description?: string;      // optional if you want
  licenseNumber?: string;    // optional for now
};

export type FarmContextType = {
  farms: Farm[];
  addFarm: (farm: Omit<Farm, "id">) => void;
};
