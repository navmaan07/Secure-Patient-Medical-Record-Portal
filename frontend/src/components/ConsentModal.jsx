
export default function ConsentModal({ onClose, onConfirm }) {
  return (
    <div className="card" style={{ border: "2px solid #1976d2" }}>
      <h3>Consent Confirmation</h3>
      <p>Grant temporary access to this encrypted record.</p>
      <button className="btn-primary" onClick={onConfirm}>Confirm</button>
      <button onClick={onClose} style={{ marginLeft: 10 }}>Cancel</button>
    </div>
  );
}
