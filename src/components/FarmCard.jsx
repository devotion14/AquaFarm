import { useState } from "react";
import { MoreVertical } from "lucide-react";
import { useNavigate } from "react-router-dom";

const StatusBadge = ({ status }) => {
  let bgColor = "";
  let textColor = "";
  switch (status.toLowerCase()) {
    case "active":
      bgColor = "bg-green-200";
      textColor = "text-green-800";
      break;
    case "inactive":
      bgColor = "bg-red-200";
      textColor = "text-red-800";
      break;
    case "pending":
      bgColor = "bg-yellow-200";
      textColor = "text-yellow-800";
      break;
    default:
      bgColor = "bg-gray-200";
      textColor = "text-gray-800";
  }
  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${bgColor} ${textColor}`}>
      {status}
    </span>
  );
};

export const FarmCard = ({ name, location, status, fishType, cages, stock, harvested }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/farms/edit/${name}`);
    setDropdownOpen(false);
  };
  const handleDelete = () => {
    console.log("Delete farm:", name);
    setDropdownOpen(false);
  };
  const handleViewAnalytics = () => {
    console.log("View analytics for farm:", name);
    navigate(`/analytics/${name}`);
    setDropdownOpen(false);
  };

  return (
    <div className="bg-white shadow-card p-6 rounded relative">
      <div className="absolute top-4 right-4 z-10">
        <button onClick={() => setDropdownOpen(!dropdownOpen)} className="text-gray-500 hover:text-gray-700">
          <MoreVertical className="w-5 h-5" />
        </button>
        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 focus:outline-none">
            <button onClick={handleEdit} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">Edit</button>
            <button onClick={handleDelete} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">Delete</button>
            <button onClick={handleViewAnalytics} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">View Analytics</button>
          </div>
        )}
      </div>
      <h2 className="text-lg font-bold text-foreground">{name}</h2>
      <p className="text-sm text-accent">{location}</p>
      <div className="mt-1">
        <StatusBadge status={status} />
      </div>
      <div className="mt-4 text-sm space-y-1">
        <p>Fish Type: {fishType}</p>
        <p>Cages: {cages}</p>
        <p>Stock: {stock} fish</p>
        <p>Harvested: {harvested}</p>
      </div>
      <div className="mt-4 flex gap-2">
        <button className="px-3 py-1 bg-primary text-white rounded text-sm shadow hover:opacity-90">Operations</button>
        <button className="px-3 py-1 bg-secondary text-foreground border border-border rounded text-sm">Analytics</button>
      </div>
    </div>
  );
};


