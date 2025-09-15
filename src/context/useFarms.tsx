import { useContext } from "react";
import { FarmContext } from "./FarmContext";

export const useFarms = () => {
  const ctx = useContext(FarmContext);
  if (!ctx) throw new Error("useFarms must be used inside FarmProvider");
  return ctx;
};
