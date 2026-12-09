
function StatusBadge({ status }) {
  const statusClass = {
    Active: "active",
    Inactive: "inactive",
    "Under Maintenance": "maintenance",
  };

  return (
    <span className={`status-badge ${statusClass[status]}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
