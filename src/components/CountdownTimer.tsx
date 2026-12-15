"use client";

import React, { useEffect, useState } from "react";
import { toBengaliDigits } from "@/lib/bengaliNumbers";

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
        {["দিন", "ঘণ্টা", "মিনিট", "সেকেন্ড"].map((label) => (
          <div
            key={label}
            className="rounded-xl border border-[#A88340]/35 dark:border-[#D4AF63]/35 bg-[#FEFCF7]/90 dark:bg-[#141D33]/90 px-1.5 sm:px-3 py-2.5 sm:py-3 text-center shadow-sm"
          >
            <div className="font-display text-xl sm:text-3xl font-semibold text-[#8C6A2E] dark:text-[#E6C278]">
              --
            </div>
            <div className="text-[10px] sm:text-xs font-medium text-[#7B6648] dark:text-[#C5B495]">
              {label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (remaining.isPast) {
    return (
      <p className="inline-flex items-center rounded-full border border-[#A88340]/40 dark:border-[#D4AF63]/40 bg-[#FDF8EE] dark:bg-[#141D33]/90 px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium text-[#8C6A2E] dark:text-[#E6C278]">
        শুভ বিবাহের দিন উপস্থিত — নবদম্পতির জন্য আন্তরিক দোয়া ও শুভকামনা!
      </p>
    );
  }

  const units = [
    { label: "দিন", value: remaining.days },
    { label: "ঘণ্টা", value: remaining.hours },
    { label: "মিনিট", value: remaining.minutes },
    { label: "সেকেন্ড", value: remaining.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-5 max-w-md mx-auto">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="rounded-xl border border-[#A88340]/35 dark:border-[#D4AF63]/35 bg-[#FEFCF7]/95 dark:bg-[#141D33]/95 px-1.5 sm:px-4 py-2.5 sm:py-3 text-center shadow-sm"
        >
          <div className="font-display text-xl sm:text-3xl font-semibold text-[#8C6A2E] dark:text-[#E6C278] tabular-nums">
            {toBengaliDigits(String(unit.value).padStart(2, "0"))}
          </div>
          <div className="text-[10px] sm:text-xs font-medium text-[#7B6648] dark:text-[#C5B495] mt-0.5">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
}
