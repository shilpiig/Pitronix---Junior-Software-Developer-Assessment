
function StatusFilter({ statusFilter, onStatusChange }) {
  return (
    <div className="filter-container">
      <label htmlFor="status-filter">Filter by status:</label>

      <select
        id="status-filter"
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="All">All Statuses</option>
        <option value="Active">Active</option>
        <option value="Under Maintenance">Under Maintenance</option>
        <option value="Inactive">Inactive</option>
      </select>
    </div>
  );
}

export default StatusFilter;
