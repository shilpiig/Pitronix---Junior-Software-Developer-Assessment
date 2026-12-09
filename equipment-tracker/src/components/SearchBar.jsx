
import { Search } from "lucide-react";

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-container">
      <Search size={18} />

      <input
        type="text"
        placeholder="Search by equipment name or serial number..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search equipment by name or serial number"
      />
    </div>
  );
}

export default SearchBar;
