"use client";

import React, { useEffect, useState } from "react";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateRemaining(targetISO: string): TimeRemaining {
  const target = new Date(targetISO).getTime();
  const now = Date.now();
  if (Number.isNaN(target) || target <= now) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: target <= now };
  }
  const diff = target - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownTimer({ targetISO }: { targetISO: string }) {
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    const immediate = window.setTimeout(() => {
      setRemaining(calculateRemaining(targetISO));
    }, 0);
    const timer = window.setInterval(() => {
      setRemaining(calculateRemaining(targetISO));
    }, 1000);
    return () => {
      window.clearTimeout(immediate);
      window.clearInterval(timer);
    };
  }, [targetISO]);

  if (!remaining) {
    return (
      <div className="grid grid-cols-4 gap-2 sm:gap-5 max-w-md mx-auto">
        {["Days", "Hours", "Mins", "Secs"].map((label) => (
          <div
            key={label}
            className="rounded-xl border border-[#A88340]/35 bg-[#FEFCF7]/90 px-1.5 sm:px-3 py-2.5 sm:py-3 text-center shadow-sm"
          >
            <div className="font-display text-xl sm:text-3xl font-semibold text-[#8C6A2E]">--</div>
            <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#7B6648]">
              {label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (remaining.isPast) {
    return (
      <p className="inline-flex items-center rounded-full border border-[#A88340]/40 bg-[#FDF8EE] px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium text-[#8C6A2E]">
        Celebration Day Has Arrived — Blessings to the Newlyweds!
      </p>
    );
  }

  const units = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Mins", value: remaining.minutes },
    { label: "Secs", value: remaining.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-5 max-w-md mx-auto">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="rounded-xl border border-[#A88340]/35 bg-[#FEFCF7]/95 px-1.5 sm:px-4 py-2.5 sm:py-3 text-center shadow-sm"
        >
          <div className="font-display text-xl sm:text-3xl font-semibold text-[#8C6A2E] tabular-nums">
            {String(unit.value).padStart(2, "0")}
          </div>
          <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#7B6648] mt-0.5">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
}
