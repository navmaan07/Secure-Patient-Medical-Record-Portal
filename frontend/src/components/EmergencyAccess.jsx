
import { useState } from "react";

export default function EmergencyAccess() {
  const [active, setActive] = useState(false);
  const [time, setTime] = useState(15);

  const start = () => {
    setActive(true);
    let t = 15;
    const timer = setInterval(() => {
      t--;
      setTime(t);
      if (t === 0) {
        clearInterval(timer);
        setActive(false);
      }
    }, 60000);
  };

  return (
    <div className="card" style={{ border: "2px dashed red" }}>
      <h2>🚨 Emergency Access</h2>
      {active ? (
        <p>Biometric Verified ✅ — Expires in {time} minutes</p>
      ) : (
        <button className="btn-danger" onClick={start}>
          Activate Emergency Access
        </button>
      )}
    </div>
  );
}
