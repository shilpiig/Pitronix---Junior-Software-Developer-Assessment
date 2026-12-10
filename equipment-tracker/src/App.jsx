
import { useEffect, useMemo, useState } from "react";

import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import EquipmentTable from "./components/EquipmentTable";
import EquipmentForm from "./components/EquipmentForm";
import SearchBar from "./components/SearchBar";
import StatusFilter from "./components/StatusFilter";

import { useEquipment } from "./hooks/useEquipment";

function App() {
  // Get equipment data and functions from custom hook
  const {
    equipment,
    addEquipment,
    updateEquipment,
    deleteEquipment,
    storageError,
  } = useEquipment();
  const [notification, setNotification] = useState("");
  useEffect(() => {
  if (!notification) return;

  const timer = setTimeout(() => {
    setNotification("");
  }, 3000);

  return () => clearTimeout(timer);
}, [notification]);
  // Form states
  const [showForm, setShowForm] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState(null);

  // Search and filter states
const [searchTerm, setSearchTerm] = useState(() => {
  try {
    return localStorage.getItem("equipment-search") || "";
  } catch {
    return "";
  }
});

const [statusFilter, setStatusFilter] = useState(() => {
  try {
    const saved = localStorage.getItem("equipment-status-filter");
    return ["All", "Active", "Under Maintenance", "Inactive"].includes(saved)
      ? saved
      : "All";
  } catch {
    return "All";
  }
});

useEffect(() => {
  try {
    localStorage.setItem("equipment-search", searchTerm);
    localStorage.setItem("equipment-status-filter", statusFilter);
  } catch (error) {
    console.error("Unable to save filters:", error);
  }
}, [searchTerm, statusFilter]);

  // Open Add Equipment form
  function openAddForm() {
    setEditingEquipment(null);
    setShowForm(true);
  }

  // Open Edit Equipment form
  function openEditForm(item) {
    setEditingEquipment(item);
    setShowForm(true);
  }

  // Close form
  function closeForm() {
    setShowForm(false);
    setEditingEquipment(null);
  }

  // Save new or updated equipment
  function handleSave(formData) {
  let saved;

  if (editingEquipment) {
    saved = updateEquipment(editingEquipment.id, formData);

    if (saved) {
      setNotification("Equipment updated successfully!");
    }
  } else {
    saved = addEquipment(formData);

    if (saved) {
      setNotification("Equipment added successfully!");
    }
  }

  return saved;
}

function handleDelete(id) {
  const deleted = deleteEquipment(id);

  if (deleted) {
    setNotification("Equipment deleted successfully!");
  }
}

  // Search and filter equipment
  const query = searchTerm.trim().toLowerCase();
  const filteredEquipment = useMemo(() => equipment.filter((item) => {
    // Search by name or serial number
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.serialNumber.toLowerCase().includes(query);

    // Filter by status
    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    // Both conditions must match
    return matchesSearch && matchesStatus;
  }), [equipment, query, statusFilter]);

  function clearFilters() {
  setSearchTerm("");
  setStatusFilter("All");
}

  return (
    <div className="app-container">

      {/* Dashboard Header */}
      <Header />

      {/* Statistics Cards */}
      <StatsCards equipment={equipment} />

      {/* Equipment Section */}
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

        {/* Storage Error */}
        {storageError && (
          <p role="alert" className="error-message">
            {storageError}
          </p>
        )}
       {notification && (
        <p role="status" className="success-message">
        {notification}
        </p>
       )}
        {/* Search and Status Filter */}
        <div className="search-filter-container">
  <SearchBar
    searchTerm={searchTerm}
    onSearchChange={setSearchTerm}
  />

  <StatusFilter
    statusFilter={statusFilter}
    onStatusChange={setStatusFilter}
  />

  <button
    type="button"
    className="clear-filter-button"
    onClick={clearFilters}
  >
    Clear Filters
  </button>
</div>

        {/* Equipment Table or Empty State */}
        {filteredEquipment.length > 0 ? (
          <EquipmentTable
            equipment={filteredEquipment}
            onEdit={openEditForm}
            onDelete={handleDelete}
          />
        ) : (
          <div className="empty-state">
            {equipment.length === 0 ? (
              <>
                <h3>No equipment available</h3>
                <p>Add your first equipment to get started.</p>
              </>
            ) : (
              <>
                <h3>No matching equipment found</h3>
                <p>
                  Try changing your search text or status filter.
                </p>
              </>
            )}
          </div>
        )}

      </div>

      {/* Add/Edit Equipment Form */}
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
