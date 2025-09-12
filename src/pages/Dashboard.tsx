import { Card } from "../components/Card";
import { Fish, Activity, TrendingUp, DollarSign } from "lucide-react";
import { FarmCard } from "../components/FarmCard";

<FarmCard
  name="Rufiji Fish Farm"
  location="Rufiji, Tanzania"
  status="active"
  fishType="Tilapia"
  cages={12}
  stock={300}
  harvested="200 kg"
/>
export const Dashboard = () => (
  <div>
    <h1 className="text-2xl font-semibold mb-4">Farm Overview</h1>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <Card title="Total Farms" value="4" icon={<Fish />} />
      <Card title="Total Stock" value="2,450" icon={<Activity />} />
      <Card 
        title="Monthly Harvest" 
        value="850 kg" 
        icon={<TrendingUp />} 
        growth={{ percent: "+12%", direction: "up" }} 
      />
      <Card 
        title="Revenue" 
        value={`TSh ${ (15280 * 2700).toLocaleString() }`} 
        icon={<DollarSign />} 
        growth={{ percent: "+8%", direction: "up" }} 
      />
    </div>
    {/* Add farm cards grid here */}
  </div>
);
