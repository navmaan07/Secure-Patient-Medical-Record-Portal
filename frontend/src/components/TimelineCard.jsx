
export default function TimelineCard({ record, openConsent }) {
  return (
    <div className="card">
      <h3>{record.hospital}</h3>
      <p><b>Date:</b> {record.date}</p>
      <p>
        <span className="badge badge-encrypted">Encrypted</span>{" "}
        {record.consentGranted
          ? <span className="badge badge-encrypted">Consent Granted</span>
          : <span className="badge badge-restricted">Consent Required</span>}
      </p>
      <p><b>Record:</b> {record.consentGranted ? record.diagnosis : "Restricted"}</p>
      <button className="btn-primary" onClick={() => openConsent(record.id)}>
        Manage Consent
      </button>
    </div>
  );
}
