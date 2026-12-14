import { useEffect, useState } from 'react';
import { wedding } from '../siteConfig';

function untilWedding() {
  const remaining = Math.max(0, new Date(wedding.dateISO).getTime() - Date.now());
  return [
    Math.floor(remaining / 86400000),
    Math.floor(remaining / 3600000) % 24,
    Math.floor(remaining / 60000) % 60,
    Math.floor(remaining / 1000) % 60,
  ];
}

export default function Countdown() {
  const [count, setCount] = useState(untilWedding);
  useEffect(() => {
    const id = window.setInterval(() => setCount(untilWedding()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="countdown" aria-label="Time until our wedding">
      {['days','hours','minutes','seconds'].map((label, index) => (
        <div className="count-unit" key={label}>
          <span className="count-value">{String(count[index]).padStart(2, '0')}</span>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
