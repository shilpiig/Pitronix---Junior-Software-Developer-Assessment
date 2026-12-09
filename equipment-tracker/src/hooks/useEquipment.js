
import { useState } from "react";
import { loadEquipment, saveEquipment } from "../utils/storage";

// Sample data shown when the application runs for the first time
const sampleEquipment = [
  {
    id: "EQ-001",
    name: "Dell Laptop",
    serialNumber: "LAP-001",
    category: "Electrical",
    status: "Active",
    location: "Bangalore",
    createdAt: new Date().toISOString(),
  },
  {
    id: "EQ-002",
    name: "Office Generator",
    serialNumber: "GEN-002",
    category: "Mechanical",
    status: "Under Maintenance",
    location: "Mumbai",
    createdAt: new Date().toISOString(),
  },
  {
    id: "EQ-003",
    name: "HP Printer",
    serialNumber: "PRI-003",
    category: "Electrical",
    status: "Inactive",
    location: "Delhi",
    createdAt: new Date().toISOString(),
  },
  {
    id: "EQ-004",
    name: "Air Conditioner",
    serialNumber: "AC-004",
    category: "Electrical",
    status: "Active",
    location: "Pune",
    createdAt: new Date().toISOString(),
  },
];

function getInitialData() {
  try {
    const savedEquipment = loadEquipment();

    if (savedEquipment !== null) {
      return {
        equipment: savedEquipment,
        storageError: "",
      };
    }

    // First visit: save sample equipment
    saveEquipment(sampleEquipment);

    return {
      equipment: sampleEquipment,
      storageError: "",
    };
  } catch (error) {
    return {
      equipment: sampleEquipment,
      storageError: error.message,
    };
  }
}

export function useEquipment() {
  const [initialData] = useState(getInitialData);

  const [equipment, setEquipment] = useState(initialData.equipment);
  const [storageError, setStorageError] = useState(
    initialData.storageError
  );

  // Save data first, then update React state
  function commitEquipment(updatedEquipment) {
    try {
      saveEquipment(updatedEquipment);
      setEquipment(updatedEquipment);
      setStorageError("");
      return true;
    } catch (error) {
      setStorageError(error.message);
      return false;
    }
  }

  // Add equipment
  function addEquipment(newEquipment) {
    const equipmentWithDetails = {
      ...newEquipment,
      id: `EQ-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    return commitEquipment([
      ...equipment,
      equipmentWithDetails,
    ]);
  }

  // Update equipment
  function updateEquipment(id, updatedData) {
    const updatedEquipment = equipment.map((item) =>
      item.id === id
        ? { ...item, ...updatedData }
        : item
    );

    return commitEquipment(updatedEquipment);
  }

  // Delete equipment
  function deleteEquipment(id) {
    const updatedEquipment = equipment.filter(
      (item) => item.id !== id
    );

    return commitEquipment(updatedEquipment);
  }

  return {
    equipment,
    addEquipment,
    updateEquipment,
    deleteEquipment,
    storageError,
  };
}
