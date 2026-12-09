
import {
  Package,
  CheckCircle,
  Wrench,
  XCircle,
} from "lucide-react";

function StatsCards({ equipment }) {
  const total = equipment.length;

  const active = equipment.filter(
    (item) => item.status === "Active"
  ).length;

  const maintenance = equipment.filter(
    (item) => item.status === "Under Maintenance"
  ).length;

  const inactive = equipment.filter(
    (item) => item.status === "Inactive"
  ).length;

  const stats = [
    {
      title: "Total Equipment",
      value: total,
      icon: Package,
    },
    {
      title: "Active",
      value: active,
      icon: CheckCircle,
    },
    {
      title: "Under Maintenance",
      value: maintenance,
      icon: Wrench,
    },
    {
      title: "Inactive",
      value: inactive,
      icon: XCircle,
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className="stat-card" key={stat.title}>
            <div className="stat-info">
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
            </div>

            <Icon size={28} />
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;
