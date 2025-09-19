import { useParams } from "react-router-dom";
import { useFarms } from "../context/useFarms.js";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const FarmAnalytics = () => {
  const { id } = useParams();
  const { farms } = useFarms();
  const farm = farms.find((f) => f.id === Number(id));

  if (!farm) return <p className="p-6 text-red-600">Farm not found. Check the URL.</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">{farm.name} – Analytics</h1>
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Harvest Trends</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={farm.harvestHistory || []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="harvest" stroke="hsl(213, 94%, 68%)" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};


