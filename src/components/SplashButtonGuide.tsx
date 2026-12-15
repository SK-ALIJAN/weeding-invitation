"use client";

import React from "react";

export function SplashButtonGuide({ onClick }: { onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className="animate-guide-bob absolute -right-8 sm:-right-14 -top-6 sm:-top-6 z-0 flex flex-col items-center select-none cursor-pointer"
      aria-hidden="true"
    >
      {/* Cute Floating Bengali Speech Bubble */}
      <div className="relative mb-0.5 -translate-x-2 sm:translate-x-0 rounded-full border border-[#8C6A2E]/50 dark:border-[#F3DFB4]/65 bg-[#FEFBF5] dark:bg-[#1A2540] px-2 py-0.5 text-[9px] sm:text-[10px] font-bold text-[#6E511E] dark:text-[#FCE7B2] shadow-md whitespace-nowrap">
        এখানে ক্লিক করুন!
        <span className="absolute -bottom-1 left-4 h-2 w-2 rotate-45 border-r border-b border-[#8C6A2E]/50 dark:border-[#F3DFB4]/65 bg-[#FEFBF5] dark:bg-[#1A2540]" />
      </div>

      {/* Cute Chibi Golden Star Mascot Peeking Behind the Button & Pointing Left */}
      <svg
        viewBox="0 0 96 92"
        className="h-14 w-14 sm:h-16 sm:w-16 drop-shadow-[0_6px_10px_rgba(0,0,0,0.28)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="chibiStarBody" x1="20" y1="16" x2="76" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="52%" stopColor="#F0C258" />
            <stop offset="100%" stopColor="#C9922A" />
          </linearGradient>
        </defs>

        {/* Tiny Royal Crescent Cap / Topi */}
        <path
          d="M39 20C39 13.5 44 9.5 50 9.5C56 9.5 61 13.5 61 20H39Z"
          fill="#1B4D3E"
          stroke="#6E511E"
          strokeWidth="1.8"
        />
        <path
          d="M38 20H62"
          stroke="#FCE7B2"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Tiny Crescent Badge on Topi */}
        <path
          d="M51.5 12.6C49.6 12.6 48.2 14.1 48.2 15.8C48.2 17.5 49.6 18.8 51.5 18.8C50.4 18.4 49.8 17.2 49.8 15.8C49.8 14.4 50.4 13.1 51.5 12.6Z"
          fill="#FFE8A3"
        />

        {/* Chibi Rounded Star Body */}
        <path
          d="M50 18.5C52.6 18.5 55.3 26.2 57.4 29.8C61.2 30.8 71.5 31.2 73 34.4C74.5 37.6 66.8 44.5 65.5 48.2C66.8 52.4 70.6 61.6 67.8 64.2C65 66.8 56.2 62.6 52 62.6C47.8 62.6 39 66.8 36.2 64.2C33.4 61.6 37.2 52.4 38.5 48.2C37.2 44.5 29.5 37.6 31 34.4C32.5 31.2 42.8 30.8 46.6 29.8C48.7 26.2 47.4 18.5 50 18.5Z"
          fill="url(#chibiStarBody)"
          stroke="#6E511E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Rosy Cheeks */}
        <ellipse cx="40.5" cy="46.5" rx="3.4" ry="2.1" fill="#F28482" fillOpacity="0.65" />
        <ellipse cx="59.5" cy="46.5" rx="3.4" ry="2.1" fill="#F28482" fillOpacity="0.65" />

        {/* Blinking Cute Kawaii Eyes */}
        <g className="animate-guide-blink">
          <circle cx="44" cy="41.5" r="2.9" fill="#3B2A16" />
          <circle cx="44.9" cy="40.4" r="1" fill="#FFFFFF" />
          <circle cx="56" cy="41.5" r="2.9" fill="#3B2A16" />
          <circle cx="56.9" cy="40.4" r="1" fill="#FFFFFF" />
        </g>

        {/* Happy Little Smile */}
        <path
          d="M46.5 47.2C47.8 49.4 52.2 49.4 53.5 47.2"
          stroke="#3B2A16"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Cheerful Little Waving Right Arm */}
        <path
          d="M67 45C73.5 42 77.5 36.5 76 32.5"
          stroke="#6E511E"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="76" cy="31.8" r="3.2" fill="#FFE699" stroke="#6E511E" strokeWidth="1.8" />

        {/* Animated Left Arm & Cartoon Finger Pointing Right at the Button */}
        <g className="animate-guide-point">
          <path
            d="M34 49C25 49 17 48.5 10 47.5"
            stroke="#6E511E"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Cute Cartoon Pointing Hand */}
          <path
            d="M15 44.2C12 43.8 7 44.5 4.8 46.8C3.5 48.2 5.2 50.2 7.8 49.6L11.8 49C10.5 51 12.2 53 14.8 52.2L17.5 51.2C19 50.5 18.8 45 15 44.2Z"
            fill="#FFF3C4"
            stroke="#6E511E"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Little Sparkle Near Finger */}
        <path
          d="M8 35L9.2 38.2L12.4 39.4L9.2 40.6L8 43.8L6.8 40.6L3.6 39.4L6.8 38.2L8 35Z"
          fill="#FCE7B2"
        />
      </svg>
    </div>
  );
}
