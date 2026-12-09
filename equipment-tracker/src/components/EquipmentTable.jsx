
import { Pencil, Trash2 } from "lucide-react";
import StatusBadge from "./StatusBadge";

function EquipmentTable({ equipment }) {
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
                    aria-label={`Edit ${item.name}`}
                    disabled
                    title="Edit feature coming next"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    aria-label={`Delete ${item.name}`}
                    disabled
                    title="Delete feature coming next"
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
