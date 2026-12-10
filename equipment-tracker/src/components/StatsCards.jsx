
import {
  Package,
  CheckCircle,
  Wrench,
  XCircle,
} from "lucide-react";

function StatsCards({ equipment }) {
  const counts = equipment.reduce(
    (totals, item) => {
      if (item.status === "Active") totals.active += 1;
      if (item.status === "Under Maintenance") totals.maintenance += 1;
      if (item.status === "Inactive") totals.inactive += 1;
      return totals;
    },
    { active: 0, maintenance: 0, inactive: 0 }
  );

  const total = equipment.length;
  const { active, maintenance, inactive } = counts;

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
