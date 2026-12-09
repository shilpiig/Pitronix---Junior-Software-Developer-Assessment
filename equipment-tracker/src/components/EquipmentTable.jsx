
import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

import DeleteConfirmation from "./DeleteConfirmation";
import StatusBadge from "./StatusBadge";

function EquipmentTable({ equipment, onEdit, onDelete }) {

  // Store the equipment selected for deletion
  const [equipmentToDelete, setEquipmentToDelete] = useState(null);

  // Confirm and delete equipment
  function handleConfirmDelete() {
    if (equipmentToDelete) {
      onDelete(equipmentToDelete.id);
      setEquipmentToDelete(null);
    }
  }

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

                  {/* Edit Button */}
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    aria-label={`Edit ${item.name}`}
                    title="Edit equipment"
                  >
                    <Pencil size={17} />
                  </button>

                  {/* Delete Button */}
                  <button
                    type="button"
                    onClick={() => setEquipmentToDelete(item)}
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

      {/* Delete Confirmation Dialog */}
      {equipmentToDelete && (
        <DeleteConfirmation
          equipmentName={equipmentToDelete.name}
          onCancel={() => setEquipmentToDelete(null)}
          onConfirm={handleConfirmDelete}
        />
      )}

    </div>
  );
}

export default EquipmentTable;
