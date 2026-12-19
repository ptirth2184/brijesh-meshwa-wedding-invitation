"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";

const TARGET = new Date("2027-12-30T09:00:00+05:30").getTime();

export function CountdownStrip() {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    function tick() {
      const diff = Math.max(0, TARGET - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: t.days, value: timeLeft ? String(timeLeft.days) : "---" },
    { label: t.hours, value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: t.minutes, value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: t.seconds, value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <div
      className="mx-auto mt-8 grid max-w-md grid-cols-4 border-y border-[#b89246]/45 py-4"
      role="timer"
      aria-label="Countdown to Wedding Day"
    >
      {units.map((u, idx) => (
        <div
          key={u.label}
          className={`flex flex-col items-center ${
            idx > 0 ? "border-l border-[#b89246]/30" : ""
          }`}
        >
          <span className="font-display text-xl sm:text-2xl text-[#5e2930] leading-none">
            {u.value}
          </span>
          <span className="mt-1.5 font-ui text-[9px] tracking-[0.18em] uppercase text-[#8a7467]">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
