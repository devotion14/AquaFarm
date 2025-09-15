type StatusBadgeProps = {
  status: string;
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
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
    <span
      className={`px-2 py-1 text-xs font-semibold rounded-full ${bgColor} ${textColor}`}
    >
      {status}
    </span>
  );
};

type FarmCardProps = {
  name: string;
  location: string;
  status: string;
  fishType: string;
  cages: number;
  stock: number;
  harvested: string;
};

export const FarmCard = ({
  name,
  location,
  status,
  fishType,
  cages,
  stock,
  harvested,
}: FarmCardProps) => (
  <div className="bg-white shadow-card p-6 rounded relative">
    <div className="absolute top-4 right-4">
      {/* DropdownMenu or action icons */}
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
      <button className="px-3 py-1 bg-primary text-white rounded text-sm shadow hover:opacity-90">
        Operations
      </button>
      <button className="px-3 py-1 bg-secondary text-foreground border border-border rounded text-sm">
        Analytics
      </button>
    </div>
  </div>
);
