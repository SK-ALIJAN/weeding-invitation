"use client";

import React from "react";
import { Music, VolumeX } from "lucide-react";
import { useMusic } from "@/context/MusicContext";

export function MusicToggle({ className = "" }: { className?: string }) {
  const { isPlaying, waitingForGesture, toggleMusic } = useMusic();

  return (
    <button
      type="button"
      data-music-toggle="true"
      onClick={toggleMusic}
      className={`relative inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/40 bg-[#FEFCF7] dark:border-[#D4AF63]/40 dark:bg-[#141C2E]/90 px-2.5 sm:px-3 py-1.5 text-xs font-medium text-[#5B4A32] dark:text-[#F3DFB4] hover:bg-[#F2E9D8] dark:hover:bg-[#1D2840] transition cursor-pointer shadow-xs ${className}`}
      title={isPlaying ? "পটভূমির সংগীত বন্ধ করুন" : "পটভূমির সংগীত চালু করুন"}
      aria-label={isPlaying ? "পটভূমির সংগীত বন্ধ করুন" : "পটভূমির সংগীত চালু করুন"}
      aria-pressed={isPlaying}
    >
      {isPlaying ? (
        <>
          <Music className="h-3.5 w-3.5 text-[#8C6A2E] dark:text-[#E8C77B] animate-pulse" />
          <span className="hidden sm:inline">মিউজিক চলছে</span>
        </>
      ) : waitingForGesture ? (
        <>
          <span className="relative flex h-3.5 w-3.5 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4AF63]/60" />
            <Music className="relative h-3.5 w-3.5 text-[#8C6A2E] dark:text-[#E8C77B]" />
          </span>
          <span className="hidden sm:inline">মিউজিক চালু করুন</span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-[#8C6A2E] dark:text-[#C5B495]" />
          <span className="hidden sm:inline">মিউজিক</span>
        </>
      )}
    </button>
  );
}
