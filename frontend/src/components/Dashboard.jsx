
import { useEffect, useState } from "react";
import Header from "./Header";
import TimelineCard from "./TimelineCard";
import ConsentModal from "./ConsentModal";
import EmergencyAccess from "./EmergencyAccess";

export default function Dashboard() {
  const [records, setRecords] = useState([]);
  const [consentId, setConsentId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/records")
      .then(r => r.json())
      .then(setRecords);
  }, []);

  const confirmConsent = () => {
    fetch(`http://localhost:5000/consent/${consentId}`, { method: "POST" })
      .then(() => window.location.reload());
  };

  return (
    <div className="container">
      <Header />
      {records.map(r => (
        <TimelineCard key={r.id} record={r} openConsent={setConsentId} />
      ))}
      {consentId && (
        <ConsentModal onClose={() => setConsentId(null)} onConfirm={confirmConsent} />
      )}
      <EmergencyAccess />
    </div>
  );
}
