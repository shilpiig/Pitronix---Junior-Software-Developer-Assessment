const STORAGE_KEY = "equipment-tracker-data";

// Read equipment from localStorage
export function loadEquipment() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData === null) {
      return null;
    }

    const parsedData = JSON.parse(savedData);

    if (!Array.isArray(parsedData)) {
      throw new Error("Invalid equipment data");
    }

    return parsedData;
  } catch (error) {
    throw new Error("Unable to load equipment from browser storage.", {
      cause: error,
    });
  }
}

// Save equipment to localStorage
export function saveEquipment(equipment) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(equipment));
    return true;
  } catch (error) {
    throw new Error(
      "Unable to save changes. Browser storage may be unavailable or full.",
      { cause: error }
    );
  }
}