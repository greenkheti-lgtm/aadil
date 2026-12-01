"use client";

import { useEffect, useState } from "react";

/**
 * Personalised links: share  https://your-site/?to=Mr. Richhpal Singh Shekhawat Ji
 * and the guest's name appears on the invite.
 */
export function useGuest() {
  const [guest, setGuest] = useState("");
  useEffect(() => {
    const to = new URLSearchParams(window.location.search).get("to");
    if (to) setGuest(to.trim().slice(0, 80));
  }, []);
  return guest;
}
