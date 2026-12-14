"use client";

import React, { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { WeddingDetails } from "@/data/wedding";
import { BotanicalCorner, HeartSwirlDivider } from "@/components/OrnamentDivider";

export function WelcomeSplash({
  wedding,
  isOpen,
  onClose,
}: {
  wedding: WeddingDetails;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [opening, setOpening] = useState(false);

  if (!isOpen && !opening) {
    return null;
  }

  const handleEnter = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      setOpening(false);
      onClose();
    }, 760);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden p-3 sm:p-6 ${
        opening ? "pointer-events-none" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to the Wedding Invitation"
    >
      {/* Left & Right Gatefold Curtains that slide apart when opened */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-[#F5EDE0] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          opening ? "-translate-x-full" : "translate-x-0"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(214, 189, 140, 0.38) 0%, transparent 55%), radial-gradient(circle at 80% 85%, rgba(196, 166, 106, 0.25) 0%, transparent 50%)",
        }}
      />

      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-[#F5EDE0] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          opening ? "translate-x-full" : "translate-x-0"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(214, 189, 140, 0.38) 0%, transparent 55%), radial-gradient(circle at 20% 85%, rgba(196, 166, 106, 0.25) 0%, transparent 50%)",
        }}
      />

      {/* Center Luxury Invitation Card — sized to fit inside 100dvh cleanly without scrollbars */}
      <div
        className={`relative z-10 w-full max-w-xl transition-all duration-500 ease-out ${
          opening ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <div className="royal-card relative rounded-3xl px-5 py-5 sm:px-10 sm:py-7 text-center shadow-[0_28px_65px_-20px_rgba(91,74,50,0.35)] border border-[#A88340]/55 overflow-hidden">
          <BotanicalCorner position="top-left" />
          <BotanicalCorner position="top-right" />
          <BotanicalCorner position="bottom-left" />
          <BotanicalCorner position="bottom-right" />

          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/40 bg-[#FEFBF5]/90 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6A2E]">
              <Sparkles className="h-3 w-3 text-[#A88340]" />
              Nikah &amp; Protibhoj Invitation
            </span>

            {/* Generous line-height so Arabic diacritics never touch text below */}
            <p
              dir="rtl"
              lang="ar"
              className="mt-2.5 mb-1.5 font-arabic text-2xl sm:text-[1.85rem] font-bold text-[#8C6A2E] leading-[1.85]"
            >
              {wedding.arabicBismillah}
            </p>

            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#5B4A32]">
              Assalamu Alaikum Warahmatullahi Wabarakatuh
            </p>

            <p className="mt-0.5 font-display text-xs sm:text-sm italic text-[#7B6648]">
              {wedding.quranicVerse}
            </p>

            {/* Smooth Arch Frame blending seamlessly into the card */}
            <div className="my-2.5 sm:my-3">
              <div className="rounded-t-full rounded-b-2xl border border-[#A88340]/45 p-1 bg-[#FCF8EF]/80 shadow-xs">
                <div className="w-28 h-32 sm:w-36 sm:h-40 overflow-hidden rounded-t-full rounded-b-xl border border-[#A88340]/25 bg-[#F9F4EA]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/nikah-couple.jpg"
                    alt={`${wedding.groom.firstName} and ${wedding.bride.firstName}`}
                    className="h-full w-full object-cover object-center mix-blend-multiply scale-[1.15]"
                  />
                </div>
              </div>
            </div>

            {/* Clean two-line couple name hierarchy — never splits first & last names */}
            <div className="space-y-0.5">
              <h2 className="font-script text-3xl sm:text-[2.65rem] text-[#8C6A2E] leading-none">
                {wedding.groom.fullName}
              </h2>
              <p className="font-display text-xs sm:text-sm italic tracking-[0.22em] uppercase text-[#A88340]">
                — weds —
              </p>
              <h2 className="font-script text-3xl sm:text-[2.65rem] text-[#8C6A2E] leading-none">
                {wedding.bride.fullName}
              </h2>
            </div>

            <HeartSwirlDivider className="mt-1 mb-2.5" />

            {/* Compact Ceremony Date Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-xs font-medium text-[#5B4A32]">
              <span className="rounded-full border border-[#A88340]/35 bg-[#FEFBF5]/90 px-2.5 py-0.5">
                19 Dec • Haldi
              </span>
              <span className="rounded-full border border-[#8C6A2E]/45 bg-[#F2E9D8] px-2.5 py-0.5 font-semibold text-[#8C6A2E]">
                20 Dec • Marriage
              </span>
              <span className="rounded-full border border-[#A88340]/35 bg-[#FEFBF5]/90 px-2.5 py-0.5">
                21 Dec • Boubhat (05 Poush)
              </span>
            </div>

            {/* Embossed Gold Wax Seal + Shimmer Open Invitation Button */}
            <div className="mt-6 sm:mt-7 flex flex-col items-center gap-3.5 w-full pb-1">
              <button
                type="button"
                onClick={handleEnter}
                className="group relative inline-flex items-center justify-center cursor-pointer focus:outline-none"
                aria-label="Open Wedding Invitation"
              >
                <span className="animate-seal-ring absolute inset-0 rounded-full border-2 border-[#A88340]/55" />
                <span className="relative overflow-hidden inline-flex items-center gap-3.5 rounded-full bg-gradient-to-r from-[#9E7B3B] via-[#8C6A2E] to-[#745621] pl-3 pr-7 py-2.5 min-h-[52px] text-sm sm:text-base font-semibold tracking-wide text-[#FEFBF5] shadow-[0_12px_28px_-8px_rgba(116,86,33,0.65)] group-hover:brightness-110 active:scale-[0.98] transition">
                  <span className="animate-shimmer pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F3DFB4]/75 bg-[#6E511E] font-display text-xs font-bold tracking-wider text-[#F9E8C3] shadow-inner">
                    {wedding.groom.monogram}&amp;{wedding.bride.monogram}
                  </span>
                  <span className="relative">Open Invitation</span>
                  <ArrowRight className="relative h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
              </button>

              <p className="text-[11px] sm:text-xs text-[#8E7A5B]">
                Tap the seal to enter &amp; view full details
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
