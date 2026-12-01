"use client";

import { useGuest } from "./useGuest";

export default function GuestGreeting() {
  const guest = useGuest();
  if (!guest) return null;
  return (
    <div className="guest-greeting">
      <span>Respected</span>
      <strong>{guest}</strong>
    </div>
  );
}
