import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";

const harvestData = [
  { month: "Jan", harvest: 400 },
  { month: "Feb", harvest: 600 },
  { month: "Mar", harvest: 800 },
  { month: "Apr", harvest: 850 },
  { month: "May", harvest: 900 },
  { month: "Jun", harvest: 950 },
];

const stockData = [
  { name: "Tilapia", value: 1200 },
  { name: "Nile Perch", value: 800 },
  { name: "Catfish", value: 450 },
];

const COLORS = ["hsl(213, 94%, 68%)", "hsl(210, 10%, 60%)", "hsl(220, 14%, 96%)"];

export const Analytics = () => {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Farm Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div className="bg-white shadow-card p-6 rounded">
          <h2 className="text-lg font-bold mb-4">Monthly Harvest (kg)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={harvestData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="harvest"
                stroke="hsl(213, 94%, 68%)"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white shadow-card p-6 rounded">
          <h2 className="text-lg font-bold mb-4">Stock Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stockData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
               {stockData.map((entry, index) => (
                    <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        name={entry.name}
                    />
                    ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};