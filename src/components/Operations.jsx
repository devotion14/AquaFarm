import { useFarms } from "../context/useFarms.js";
import { useState } from "react";

export const OperationsModal = ({ farmId, onClose }) => {
  const { farms, updateFarm } = useFarms();
  const [operation, setOperation] = useState("");

  const handleSave = () => {
    const farm = farms.find((f) => f.id === farmId);
    if (!farm) return;

    const newOperation = {
      id: farm.operations?.length ? farm.operations.length + 1 : 1,
      date: new Date().toISOString().split("T")[0],
      inputStock: 0,
      harvestedStock: 0,
      notes: operation,
    };

    const updatedFarm = {
      ...farm,
      operations: [...(farm.operations ?? []), newOperation],
    };

    updateFarm(updatedFarm);
    onClose();
  };

  return (
    <div className="modal">
      <input type="text" value={operation} onChange={(e) => setOperation(e.target.value)} placeholder="Enter operation" />
      <button onClick={handleSave}>Save</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
};


