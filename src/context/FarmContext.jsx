import { createContext, useState } from "react";

export const FarmContext = createContext(null);

export const FarmProvider = ({ children }) => {
  const [farms, setFarms] = useState([
    {
      id: 1,
      name: "Rufiji Fish Farm",
      location: "Rufiji, Tanzania",
      latitude: -7.9609,
      longitude: 38.8669,
      cages: 12,
      fishType: "Tilapia",
      stock: 800,
      harvested: "200 kg",
      status: "active",
      lastUpdate: "2 hours ago",
      operations: [],
    },
    {
      id: 2,
      name: "Mwanza Tilapia Farm",
      location: "Mwanza, Tanzania",
      latitude: -2.5164,
      longitude: 32.9167,
      cages: 8,
      fishType: "Tilapia",
      stock: 650,
      harvested: "150 kg",
      status: "active",
      lastUpdate: "1 day ago",
      operations: [],
    },
  ]);

  const addFarm = (farm) => {
    setFarms((prev) => [
      ...prev,
      { ...farm, id: prev.length + 1, operations: [] },
    ]);
  };

  const updateFarm = (updatedFarm) => {
    setFarms((prev) =>
      prev.map((farm) => (farm.id === updatedFarm.id ? updatedFarm : farm))
    );
  };

  const deleteFarm = (farmId) => {
    setFarms((prev) => prev.filter((farm) => farm.id !== farmId));
  };

  return (
    <FarmContext.Provider value={{ farms, addFarm, updateFarm, deleteFarm }}>
      {children}
    </FarmContext.Provider>
  );
};


