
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
  },
  {
    id: "EQ-002",
    name: "Office Generator",
    serialNumber: "GEN-101",
    category: "Mechanical",
    status: "Under Maintenance",
    location: "Mumbai",
  },
  {
    id: "EQ-003",
    name: "HP Printer",
    serialNumber: "HP-202",
    category: "Electrical",
    status: "Inactive",
    location: "Delhi",
  },
  {
    id: "EQ-004",
    name: "Air Conditioner",
    serialNumber: "AC-303",
    category: "Electrical",
    status: "Active",
    location: "Pune",
  },
];

function App() {
  const [equipment, setEquipment] = useState(sampleEquipment);
  const [showForm, setShowForm] = useState(false);

  const handleAddEquipment = (formData) => {
    const newEquipment = {
      ...formData,
      id: `EQ-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
    };

    setEquipment((prev) => [...prev, newEquipment]);
  };

  return (
    <div className="app-container">
      <Header />

      <main className="dashboard">
        <button
          className="save-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Equipment
        </button>

        <StatsCards equipment={equipment} />

        <section className="equipment-section">
          <h2>Equipment Records</h2>
          <EquipmentTable equipment={equipment} />
        </section>
      </main>

      {showForm && (
        <EquipmentForm
          onClose={() => setShowForm(false)}
          onSave={handleAddEquipment}
        />
      )}
    </div>
  );
}

export default App;
