
import { useState } from "react";

import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import EquipmentTable from "./components/EquipmentTable";
import EquipmentForm from "./components/EquipmentForm";

import { useEquipment } from "./hooks/useEquipment";

function App() {
  const {
    equipment,
    addEquipment,
    updateEquipment,
    deleteEquipment,
    storageError,
  } = useEquipment();

  const [showForm, setShowForm] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState(null);

  // Open Add form
  function openAddForm() {
    setEditingEquipment(null);
    setShowForm(true);
  }

  // Open Edit form
  function openEditForm(item) {
    setEditingEquipment(item);
    setShowForm(true);
  }

  // Close form
  function closeForm() {
    setShowForm(false);
    setEditingEquipment(null);
  }

  // Save new or edited equipment
  function handleSave(formData) {
    if (editingEquipment) {
      return updateEquipment(editingEquipment.id, formData);
    }

    return addEquipment(formData);
  }

  return (
    <div className="app-container">
      <Header />

      <StatsCards equipment={equipment} />

      <div className="equipment-section">
        <div className="section-header">
          <div>
            <h2>Equipment List</h2>
            <p>Manage and track your equipment</p>
          </div>

          <button onClick={openAddForm}>
            + Add Equipment
          </button>
        </div>

        {storageError && (
          <p role="alert" className="error-message">
            {storageError}
          </p>
        )}

        <EquipmentTable
          equipment={equipment}
          onEdit={openEditForm}
          onDelete={deleteEquipment}
        />
      </div>

      {showForm && (
        <EquipmentForm
          onClose={closeForm}
          onSave={handleSave}
          initialData={editingEquipment}
          equipment={equipment}
        />
      )}
    </div>
  );
}

export default App;
