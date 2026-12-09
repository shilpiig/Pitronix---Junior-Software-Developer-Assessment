
export function validateEquipment(formData, equipment, initialData = null) {
  const errors = {};

  // Validate equipment name
  if (!formData.name.trim()) {
    errors.name = "Equipment name is required.";
  } else if (formData.name.trim().length > 100) {
    errors.name = "Name cannot exceed 100 characters.";
  }

  // Validate serial number
  if (!formData.serialNumber.trim()) {
    errors.serialNumber = "Serial number is required.";
  } else {
    const duplicateSerial = equipment.some((item) => {
      return (
        item.serialNumber.toLowerCase() ===
          formData.serialNumber.trim().toLowerCase() &&
        item.id !== initialData?.id
      );
    });

    if (duplicateSerial) {
      errors.serialNumber = "This serial number already exists.";
    }
  }

  // Validate location
  if (!formData.location.trim()) {
    errors.location = "Location is required.";
  }

  // Validate category
  if (!["Electrical", "Mechanical", "Other"].includes(formData.category)) {
    errors.category = "Please select a valid category.";
  }

  // Validate status
  if (
    !["Active", "Under Maintenance", "Inactive"].includes(formData.status)
  ) {
    errors.status = "Please select a valid status.";
  }

  return errors;
}
