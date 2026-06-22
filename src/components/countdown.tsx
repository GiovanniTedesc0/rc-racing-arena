"use client";

import { useEffect, useState } from "react";

const LAUNCH = new Date("2026-09-01T18:00:00+02:00");

function getTimeLeft() {
  const diff = Math.max(0, LAUNCH.getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function Countdown() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const items = [
    { label: "Giorni", value: time.days },
    { label: "Ore", value: time.hours },
    { label: "Min", value: time.minutes },
    { label: "Sec", value: time.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-white/10 bg-black/40 px-2 py-3 text-center backdrop-blur sm:px-4"
        >
          <div className="font-display text-2xl font-bold text-white sm:text-3xl">
            {String(item.value).padStart(2, "0")}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
