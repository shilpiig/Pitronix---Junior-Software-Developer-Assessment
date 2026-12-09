
import { Pencil, Trash2 } from "lucide-react";
import StatusBadge from "./StatusBadge";

function EquipmentTable({
  equipment,
  onEdit,
  onDelete,
}) {
  const handleDelete = (item) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${item.name}?`
    );

    if (confirmed) {
      onDelete(item.id);
    }
  };

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Equipment ID</th>
            <th>Name</th>
            <th>Serial Number</th>
            <th>Category</th>
            <th>Status</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {equipment.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.serialNumber}</td>
              <td>{item.category}</td>
              <td>
                <StatusBadge status={item.status} />
              </td>
              <td>{item.location}</td>

              <td>
                <div className="action-buttons">
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    aria-label={`Edit ${item.name}`}
                    title="Edit equipment"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    aria-label={`Delete ${item.name}`}
                    title="Delete equipment"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {equipment.length === 0 && (
        <p className="empty-state">
          No equipment records available.
        </p>
      )}
    </div>
  );
}

export default EquipmentTable;
