"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);

// Soft urgency: a 9-minute counter that ticks down to 00:00 then holds.
export function Countdown({ seconds = 9 * 60 }: { seconds?: number }) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining((r) => (r > 0 ? r - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="tnum text-gold-2 font-bold">
      {pad(Math.floor(remaining / 60))}:{pad(remaining % 60)}
    </span>
  );
}
