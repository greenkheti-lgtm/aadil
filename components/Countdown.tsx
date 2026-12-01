"use client";

import { useEffect, useState } from "react";

export default function Countdown({ to, label }: { to: string; label: string }) {
  const target = new Date(to).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) return <div className="countdown" aria-hidden="true" />;
  const diff = Math.max(0, target - now);
  if (diff === 0) return <p className="countdown-done">Alhamdulillah — the day is here! 🌙</p>;

  const units = [
    ["Days", Math.floor(diff / 86_400_000)],
    ["Hours", Math.floor(diff / 3_600_000) % 24],
    ["Minutes", Math.floor(diff / 60_000) % 60],
    ["Seconds", Math.floor(diff / 1000) % 60],
  ] as const;

  return (
    <div className="countdown" role="timer" aria-label={`Time left until the ${label}`}>
      <p className="countdown-label">Counting down to the {label}</p>
      <div className="countdown-grid">
        {units.map(([u, v]) => (
          <div key={u} className="countdown-cell">
            <b>{String(v).padStart(2, "0")}</b>
            <span>{u}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
