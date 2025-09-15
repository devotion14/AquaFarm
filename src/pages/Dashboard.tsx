import { Card } from "../components/Card"; // Adjust path if needed
import { Link } from "react-router-dom";
import { BarChart3, Fish, DollarSign, TrendingUp } from "lucide-react";

const farms = [
  {
    id: 1,
    name: "Rufiji Fish Farm",
    location: "Rufiji, Tanzania",
    cages: 12,
    fishType: "Tilapia",
    stock: 800,
    harvested: "200 kg",
    status: "active",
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
  },
];

export const Dashboard = () => {
  return (
    <div className="space-y-8 bg-white p-6">
      {/* Dashboard Header */}
      <div>
        <h1 className="text-3xl font-bold text-blue-600">Farm Overview</h1>
        <p className="text-gray-500">
          Monitor your aquaculture operations and track performance
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          title="Active aquaculture sites"
          value="4"
          icon={<BarChart3 className="w-6 h-6 text-blue-600" />}
        />
        <Card
          title="Fish across all farms"
          value="2,450"
          icon={<Fish className="w-6 h-6 text-blue-600" />}
        />
        <Card
          title="Monthly Harvest"
          value="850 kg"
          icon={<TrendingUp className="w-6 h-6 text-blue-600" />}
          growth={{ percent: "+12%", direction: "up" }}
        />
        <Card
          title="Revenue"
          value="$15,280"
          icon={<DollarSign className="w-6 h-6 text-blue-600" />}
          growth={{ percent: "+8%", direction: "up" }}
        />
      </div>

      {/* Your Farms Section */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">Your Farms</h2>
        <Link to="/farms">
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            View All Farms
          </button>
        </Link>
      </div>

      {/* Farms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {farms.map((farm) => (
          <div
            key={farm.id}
            className="bg-gray-50 border border-gray-200 rounded shadow-md p-4"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{farm.name}</h3>
                <p className="text-gray-500 text-sm">{farm.location}</p>
              </div>
              {farm.status === "active" && (
                <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
                  active
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4 text-sm text-gray-700">
              <p>
                <span className="font-medium">Fish Type:</span> {farm.fishType}
              </p>
              <p>
                <span className="font-medium">Cages:</span> {farm.cages}
              </p>
              <p>
                <span className="font-medium">Stock:</span> {farm.stock}
              </p>
              <p>
                <span className="font-medium">Harvested:</span> {farm.harvested}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
