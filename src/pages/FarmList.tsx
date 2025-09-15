import { useState, useContext } from "react";
import { Search, MoreVertical, Edit, Trash2, BarChart3 } from "lucide-react";
import { FarmContext } from "../context/FarmContext";

export const FarmList = () => {
  const [search, setSearch] = useState(""); // ✅ always runs
  const farmContext = useContext(FarmContext);

  if (!farmContext) {
    return <p>Loading...</p>; // ✅ safe, hooks were already called
  }

  const { farms } = farmContext;

  const filteredFarms = farms.filter(
    (farm) =>
      farm.name.toLowerCase().includes(search.toLowerCase()) ||
      farm.location.toLowerCase().includes(search.toLowerCase()) ||
      farm.fishType.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-blue-900">Farm List</h1>
        <button
          onClick={() => (window.location.href = "/farms/add")}
          className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
        >
          Add New Farm
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-2 mb-6">
        <Search className="text-gray-400" />
        <input
          type="text"
          placeholder="Search farms by name, location, or fish type..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border rounded w-full max-w-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Empty State */}
      {filteredFarms.length === 0 ? (
        <div className="text-center text-gray-500 mt-10">
          <Search className="mx-auto mb-2" />
          <p>No farms found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFarms.map((farm) => (
            <div
              key={farm.id}
              className="bg-white shadow rounded-lg p-6 relative hover:shadow-lg transition"
            >
              {/* Dropdown */}
              <div className="absolute top-4 right-4">
                <DropdownMenu farmId={farm.id} />
              </div>

              {/* Title & Location */}
              <h2 className="text-lg font-bold text-blue-900">{farm.name}</h2>
              <p className="text-gray-500 text-sm">{farm.location}</p>

              {/* Status Badge */}
              <span
                className={`inline-block mt-2 px-2 py-1 text-xs rounded font-medium ${
                  farm.status === "active"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-300 text-gray-700"
                }`}
              >
                {farm.status}
              </span>

              {/* Farm Details */}
              <div className="mt-4 text-sm grid grid-cols-2 gap-2 text-gray-700">
                <div>
                  <p className="font-medium">Fish Type</p>
                  <p>{farm.fishType}</p>
                </div>
                <div>
                  <p className="font-medium">Fish Cages</p>
                  <p>{farm.cages} cages</p>
                </div>
                <div>
                  <p className="font-medium">Current Stock</p>
                  <p>{farm.stock} fish</p>
                </div>
                <div>
                  <p className="font-medium">Total Harvested</p>
                  <p className="text-green-600">{farm.harvested}</p>
                </div>
                <div className="col-span-2 text-xs text-gray-400 mt-2">
                  Last update: {farm.lastUpdate}
                </div>
                {farm.licenseNumber && (
                  <div className="col-span-2 text-xs text-gray-500 mt-2">
                    License: {farm.licenseNumber}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex gap-2">
                <button className="flex-1 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition">
                  Operations
                </button>
                <button className="flex-1 px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300 transition">
                  Analytics
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const DropdownMenu = ({ farmId }: { farmId: number }) => {
  const handleEdit = () => console.log("Edit farm with id:", farmId);
  const handleAnalytics = () => console.log("Analytics for farm id:", farmId);
  const handleDelete = () => console.log("Delete farm with id:", farmId);

  return (
    <div className="relative group">
      <MoreVertical className="cursor-pointer text-gray-400" />
      <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow hidden group-hover:block z-10">
        <button
          onClick={handleEdit}
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full text-sm"
        >
          <Edit className="w-4 h-4" /> Edit
        </button>
        <button
          onClick={handleAnalytics}
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full text-sm"
        >
          <BarChart3 className="w-4 h-4" /> Analytics
        </button>
        <button
          onClick={handleDelete}
          className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full text-sm text-red-600"
        >
          <Trash2 className="w-4 h-4" /> Delete
        </button>
      </div>
    </div>
  );
};
