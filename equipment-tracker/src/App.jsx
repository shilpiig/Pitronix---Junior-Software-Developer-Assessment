
import { useState } from "react";

import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import EquipmentTable from "./components/EquipmentTable";
import EquipmentForm from "./components/EquipmentForm";

const sampleEquipment = [
  {
    id: "EQ-001",
    name: "Dell Laptop",
    serialNumber: "DELL-123",
    category: "Electrical",
    status: "Active",
    location: "Bangalore",
    createdAt: new Date().toISOString(),
  },
  {
    id: "EQ-002",
    name: "Office Generator",
    serialNumber: "GEN-101",
    category: "Mechanical",
    status: "Under Maintenance",
    location: "Mumbai",
    createdAt: new Date().toISOString(),
  },
  {
    id: "EQ-003",
    name: "HP Printer",
    serialNumber: "HP-202",
    category: "Electrical",
    status: "Inactive",
    location: "Delhi",
    createdAt: new Date().toISOString(),
  },
  {
    id: "EQ-004",
    name: "Air Conditioner",
    serialNumber: "AC-303",
    category: "Electrical",
    status: "Active",
    location: "Pune",
    createdAt: new Date().toISOString(),
  },
];

function App() {
  const [equipment, setEquipment] = useState(sampleEquipment);
  const [showForm, setShowForm] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState(null);

  const handleAddEquipment = (formData) => {
    const newEquipment = {
      ...formData,
      id: `EQ-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    setEquipment((prev) => [...prev, newEquipment]);
  };

  const handleEditEquipment = (formData) => {
    setEquipment((prev) =>
      prev.map((item) =>
        item.id === editingEquipment.id
          ? { ...item, ...formData }
          : item
      )
    );

    setEditingEquipment(null);
  };

  const handleDeleteEquipment = (id) => {
    setEquipment((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const openAddForm = () => {
    setEditingEquipment(null);
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingEquipment(item);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingEquipment(null);
  };

  const handleSave = (formData) => {
    if (editingEquipment) {
      handleEditEquipment(formData);
    } else {
      handleAddEquipment(formData);
    }
  };

  return (
    <div className="app-container">
      <Header />

      <main className="dashboard">
        <button
          className="save-btn"
          onClick={openAddForm}
        >
          + Add Equipment
        </button>

        <StatsCards equipment={equipment} />

        <section className="equipment-section">
          <h2>Equipment Records</h2>

          <EquipmentTable
            equipment={equipment}
            onEdit={openEditForm}
            onDelete={handleDeleteEquipment}
          />
        </section>
      </main>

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
