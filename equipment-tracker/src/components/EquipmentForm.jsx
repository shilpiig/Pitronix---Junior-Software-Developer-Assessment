
import { useState } from "react";
import { X } from "lucide-react";

function EquipmentForm({
  onClose,
  onSave,
  initialData,
  equipment,
}) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    serialNumber: initialData?.serialNumber || "",
    category: initialData?.category || "Electrical",
    status: initialData?.status || "Active",
    location: initialData?.location || "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length > 100) {
      newErrors.name = "Maximum 100 characters allowed";
    }

    if (!formData.serialNumber.trim()) {
      newErrors.serialNumber = "Serial number is required";
    } else {
      const duplicate = equipment.some(
        (item) =>
          item.serialNumber.trim().toLowerCase() ===
            formData.serialNumber.trim().toLowerCase() &&
          item.id !== initialData?.id
      );

      if (duplicate) {
        newErrors.serialNumber =
          "Serial number already exists";
      }
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const saved = onSave(formData);

    if (saved) {
    onClose();
}
  };

  return (
    <div className="modal-overlay">
      <div className="equipment-modal">
        <div className="modal-header">
          <h2>
            {initialData ? "Edit Equipment" : "Add Equipment"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Equipment Name *</label>
            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              maxLength={100}
            />
            {errors.name && (
              <span className="error">{errors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="serialNumber">Serial Number *</label>
            <input
              id="serialNumber"
              name="serialNumber"
              value={formData.serialNumber}
              onChange={handleChange}
            />
            {errors.serialNumber && (
              <span className="error">
                {errors.serialNumber}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option>Electrical</option>
              <option>Mechanical</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option>Active</option>
              <option>Under Maintenance</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
            />
            {errors.location && (
              <span className="error">{errors.location}</span>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="save-btn">
              {initialData ? "Update Equipment" : "Save Equipment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EquipmentForm;
