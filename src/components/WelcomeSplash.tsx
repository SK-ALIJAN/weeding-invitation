"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { WeddingDetails } from "@/data/wedding";
import { BotanicalCorner, HeartSwirlDivider } from "@/components/OrnamentDivider";
import { SplashIslamicFall } from "@/components/SplashIslamicFall";
import {
  SplashButtonPeekabooHead,
  SplashButtonPeekabooPaws,
} from "@/components/SplashButtonGuide";
import { useTheme } from "@/context/ThemeContext";
import { useMusic } from "@/context/MusicContext";
import { MusicToggle } from "@/components/MusicToggle";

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
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { isDark } = useTheme();
  const { startIfAllowed } = useMusic();

  if (!isOpen && !opening) {
    return null;
  }

  const handleEnter = () => {
    if (opening) return;
    startIfAllowed();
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
      aria-label="শুভ বিবাহের আমন্ত্রণপত্রে স্বাগতম"
    >
      {/* Left & Right Gatefold Curtains that slide apart when opened */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-[#F5EDE0] dark:bg-[#090E1B] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          opening ? "-translate-x-full" : "translate-x-0"
        }`}
        style={{
          backgroundImage: isDark
            ? "radial-gradient(circle at 20% 20%, rgba(212, 175, 99, 0.16) 0%, transparent 55%), radial-gradient(circle at 80% 85%, rgba(44, 72, 138, 0.25) 0%, transparent 50%)"
            : "radial-gradient(circle at 20% 20%, rgba(214, 189, 140, 0.38) 0%, transparent 55%), radial-gradient(circle at 80% 85%, rgba(196, 166, 106, 0.25) 0%, transparent 50%)",
        }}
      />

      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-[#F5EDE0] dark:bg-[#090E1B] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          opening ? "translate-x-full" : "translate-x-0"
        }`}
        style={{
          backgroundImage: isDark
            ? "radial-gradient(circle at 80% 20%, rgba(212, 175, 99, 0.16) 0%, transparent 55%), radial-gradient(circle at 20% 85%, rgba(44, 72, 138, 0.25) 0%, transparent 50%)"
            : "radial-gradient(circle at 80% 20%, rgba(214, 189, 140, 0.38) 0%, transparent 55%), radial-gradient(circle at 20% 85%, rgba(196, 166, 106, 0.25) 0%, transparent 50%)",
        }}
      />

      {/* Single unified splash canvas: stars everywhere + Islamic motifs outside the card box */}
      <SplashIslamicFall opening={opening} cardRef={cardRef} />

      {/* Discreet background music toggle on the splash screen */}
      <div
        className={`fixed top-3.5 right-3.5 sm:top-5 sm:right-6 z-20 transition-opacity duration-300 ${
          opening ? "opacity-0" : "opacity-100"
        }`}
      >
        <MusicToggle />
      </div>

      {/* Center Luxury Invitation Card — compact enough to leave starry margins around it */}
      <div
        ref={cardRef}
        className={`relative z-10 w-full max-w-lg transition-all duration-500 ease-out ${
          opening ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <div className="royal-card relative rounded-3xl px-5 py-4 sm:px-9 sm:py-5 text-center shadow-[0_28px_65px_-20px_rgba(91,74,50,0.35)] dark:shadow-[0_28px_70px_-16px_rgba(0,0,0,0.85)] border border-[#A88340]/55 dark:border-[#D4AF63]/40 overflow-hidden dark:!bg-[#0D1527]/90">
          <BotanicalCorner position="top-left" />
          <BotanicalCorner position="top-right" />
          <BotanicalCorner position="bottom-left" />
          <BotanicalCorner position="bottom-right" />

          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/40 dark:border-[#D4AF63]/35 bg-[#FEFBF5]/90 dark:bg-[#172138]/90 px-3 py-0.5 text-[10px] sm:text-[11px] font-semibold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
              <Sparkles className="h-3 w-3 text-[#A88340] dark:text-[#E6C278]" />
              শুভ নিকাহ ও প্রীতিভোজের আমন্ত্রণপত্র
            </span>

            {/* Generous line-height so Arabic diacritics never touch text below */}
            <p
              dir="rtl"
              lang="ar"
              className="mt-2.5 mb-1.5 font-arabic text-2xl sm:text-[1.85rem] font-bold text-[#8C6A2E] dark:text-[#E6C278] leading-[1.85]"
            >
              {wedding.arabicBismillah}
            </p>

            <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#5B4A32] dark:text-[#DFD0B5]">
              আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহ
            </p>

            <p className="mt-0.5 font-display text-xs sm:text-sm text-[#7B6648] dark:text-[#C5B495]">
              {wedding.quranicVerse}
            </p>

            {/* Smooth Arch Frame blending seamlessly into the card */}
            <div className="my-1.5 sm:my-2">
              <div className="rounded-t-full rounded-b-2xl border border-[#A88340]/45 dark:border-[#D4AF63]/55 p-1 bg-[#FCF8EF]/85 dark:bg-[#1C2742]/90 shadow-xs dark:shadow-[0_0_24px_-6px_rgba(212,175,99,0.28)]">
                <div className="w-24 h-28 sm:w-32 sm:h-36 overflow-hidden rounded-t-full rounded-b-xl border border-[#A88340]/25 bg-[#F9F4EA]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/nikah-couple.jpg"
                    alt={`${wedding.groom.firstName} ও ${wedding.bride.firstName}`}
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-center mix-blend-multiply scale-[1.15]"
                  />
                </div>
              </div>
            </div>

            {/* Clean two-line couple name hierarchy */}
            <div className="space-y-1">
              <h2 className="font-script text-3xl sm:text-[2.65rem] text-[#8C6A2E] dark:text-[#E6C278] leading-tight">
                {wedding.groom.fullName}
              </h2>
              <p className="font-display text-xs sm:text-sm tracking-[0.14em] text-[#A88340] dark:text-[#D4AF63]">
                — শুভ পরিণয় —
              </p>
              <h2 className="font-script text-3xl sm:text-[2.65rem] text-[#8C6A2E] dark:text-[#E6C278] leading-tight">
                {wedding.bride.fullName}
              </h2>
            </div>

            <HeartSwirlDivider className="mt-1 mb-2.5" />

            {/* Compact Ceremony Date Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5]">
              <span className="rounded-full border border-[#A88340]/35 dark:border-[#D4AF63]/30 bg-[#FEFBF5]/90 dark:bg-[#172138]/90 px-2.5 py-0.5">
                ১৯ ডিসেম্বর • গায়ে হলুদ
              </span>
              <span className="rounded-full border border-[#8C6A2E]/45 dark:border-[#E6C278]/50 bg-[#F2E9D8] dark:bg-[#232F4D] px-2.5 py-0.5 font-semibold text-[#8C6A2E] dark:text-[#F5DC9F]">
                ২০ ডিসেম্বর • শুভ বিবাহ
              </span>
              <span className="rounded-full border border-[#A88340]/35 dark:border-[#D4AF63]/30 bg-[#FEFBF5]/90 dark:bg-[#172138]/90 px-2.5 py-0.5">
                ২১ ডিসেম্বর • বৌভাত (০৫ পৌষ)
              </span>
            </div>

            {/* Embossed Gold Wax Seal + Wider Shimmer Button + Peekaboo Baby Behind Top Edge */}
            <div className="mt-10 sm:mt-11 flex flex-col items-center gap-2.5 w-full pb-0.5">
              <div className="relative inline-flex items-center justify-center">
                {/* Baby hiding behind the button (z-[5]), peeking up and dipping down */}
                <SplashButtonPeekabooHead onClick={handleEnter} />

                <button
                  type="button"
                  onClick={handleEnter}
                  className="group relative z-10 inline-flex items-center justify-center max-w-full min-w-[258px] sm:min-w-[308px] cursor-pointer focus:outline-none"
                  aria-label="আমন্ত্রণপত্র খুলুন"
                >
                  <span className="animate-seal-ring absolute inset-0 rounded-full border-2 border-[#A88340]/55 dark:border-[#E6C278]/55" />
                  <span className="relative w-full overflow-hidden inline-flex items-center justify-between gap-3 sm:gap-4 rounded-full bg-gradient-to-r from-[#9E7B3B] via-[#8C6A2E] to-[#745621] dark:from-[#C79F4F] dark:via-[#A98237] dark:to-[#866323] pl-3.5 pr-7 sm:pl-4 sm:pr-8 py-2 min-h-[48px] sm:min-h-[52px] text-sm sm:text-base font-semibold tracking-wide text-[#FEFBF5] dark:text-[#0B101D] shadow-[0_12px_28px_-8px_rgba(116,86,33,0.65)] dark:shadow-[0_12px_30px_-6px_rgba(212,175,99,0.4)] group-hover:brightness-110 active:scale-[0.98] transition">
                    <span className="animate-shimmer pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                    <span className="relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[#F3DFB4]/75 bg-[#6E511E] dark:bg-[#121A2D] px-1 font-display text-[10px] sm:text-[11px] font-bold leading-none whitespace-nowrap text-[#F9E8C3] shadow-inner">
                      {wedding.groom.monogram} ও {wedding.bride.monogram}
                    </span>
                    <span className="relative whitespace-nowrap">আমন্ত্রণপত্র খুলুন</span>
                    <ArrowRight className="relative h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>

                {/* Little baby paw gripping button rim + pointing hand gesture tapping the button */}
                <SplashButtonPeekabooPaws onClick={handleEnter} />
              </div>

              <p className="text-[11px] sm:text-xs text-[#8E7A5B] dark:text-[#B8A787]">
                সম্পূর্ণ বিবরণ দেখতে সিলমোহরে স্পর্শ করুন
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
