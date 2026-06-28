import { useEffect, useState } from "react";

const pad = (n: number) => n.toString().padStart(2, "0");
const fmt = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

/**
 * Drives the delivery countdown off the real clock. The current window runs
 * from the start of this minute to the start of the next minute, and the
 * countdown ticks the remaining seconds (00:00:59 → 00:00:00) before the
 * window rolls to the next minute.
 */
export default function useDeliveryWindow() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const secondsLeft = 59 - now.getSeconds(); // 59 → 0 within each minute

  const start = new Date(now);
  start.setSeconds(0, 0);
  const end = new Date(start.getTime() + 60_000);

  return {
    secondsLeft,
    countdown: `00:${pad(Math.floor(secondsLeft / 60))}:${pad(secondsLeft % 60)}`,
    windowTilde: `${fmt(start)} ~ ${fmt(end)}`,
    windowDash: `${fmt(start)} - ${fmt(end)}`,
  };
}
