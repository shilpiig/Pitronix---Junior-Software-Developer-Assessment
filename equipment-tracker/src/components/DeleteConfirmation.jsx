
function DeleteConfirmation({
  equipmentName,
  onConfirm,
  onCancel,
}) {
  return (
    <div className="modal-overlay">
      <div
        className="modal-content delete-modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        aria-describedby="delete-description"
      >
        <h2 id="delete-title">Confirm Deletion</h2>

        <p id="delete-description">
          Are you sure you want to delete{" "}
          <strong>{equipmentName}</strong>?
          This action cannot be undone.
        </p>

        <div className="form-actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>

          <button
            type="button"
            className="delete-button"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmation;
