import React from "react";

export function OrnamentDivider({
  className = "",
  variant = "heart",
}: {
  className?: string;
  variant?: "heart" | "diamond";
}) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-[1px] w-14 sm:w-28 bg-gradient-to-r from-transparent via-[#B89858]/70 to-[#9E7B3B] dark:via-[#D4AF63]/60 dark:to-[#E6C278]" />
      {variant === "heart" ? (
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 text-[#9E7B3B] dark:text-[#E6C278] shrink-0"
          fill="currentColor"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-[#9E7B3B] dark:text-[#E6C278] shrink-0"
          fill="currentColor"
        >
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
        </svg>
      )}
      <div className="h-[1px] w-14 sm:w-28 bg-gradient-to-l from-transparent via-[#B89858]/70 to-[#9E7B3B] dark:via-[#D4AF63]/60 dark:to-[#E6C278]" />
    </div>
  );
}

export function HeartSwirlDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 280 34"
        className="h-7 w-52 sm:w-64 text-[#9E7B3B] dark:text-[#E6C278]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left delicate calligraphic swirl */}
        <path
          d="M126 17C112 17 104 9 90 12C76 15 68 25 50 22C36 19 28 11 16 15C11 17 10 22 15 24C20 26 24 21 21 17"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Right delicate calligraphic swirl */}
        <path
          d="M154 17C168 17 176 9 190 12C204 15 212 25 230 22C244 19 252 11 264 15C269 17 270 22 265 24C260 26 256 21 259 17"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Center outline heart */}
        <path
          d="M140 25.5C140 25.5 130.5 19.2 130.5 13.4C130.5 10.3 132.9 8 135.8 8C137.7 8 139.3 9 140 10.5C140.7 9 142.3 8 144.2 8C147.1 8 149.5 10.3 149.5 13.4C149.5 19.2 140 25.5 140 25.5Z"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="#9E7B3B"
          fillOpacity="0.14"
        />
      </svg>
    </div>
  );
}

export function BotanicalCorner({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const transform = {
    "top-left": "",
    "top-right": "scale-x-[-1]",
    "bottom-left": "scale-y-[-1]",
    "bottom-right": "scale-[-1]",
  }[position];

  const placement = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0",
    "bottom-left": "bottom-0 left-0",
    "bottom-right": "bottom-0 right-0",
  }[position];

  return (
    <svg
      viewBox="0 0 180 180"
      className={`pointer-events-none absolute ${placement} h-28 w-28 sm:h-40 sm:w-40 text-[#A88340] dark:text-[#D4AF63] opacity-75 dark:opacity-80 ${transform}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`goldLeaf-${position}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DEC288" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#B8924A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8C6A2E" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Delicate corner hairline frame */}
      <path d="M14 96V20C14 16.7 16.7 14 20 14H96" stroke="#B89858" strokeWidth="1" strokeOpacity="0.55" />
      <circle cx="20" cy="20" r="1.8" fill="#A88340" fillOpacity="0.6" />

      {/* Main botanical stem */}
      <path
        d="M4 132C12 96 28 58 64 26C82 10 102 6 122 4"
        stroke="#9E7B3B"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M24 88C46 66 74 44 106 32"
        stroke="#9E7B3B"
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />

      {/* Shaded golden leaves with delicate veins */}
      <path
        d="M16 106C4 94 6 78 18 70C26 84 26 98 16 106Z"
        fill={`url(#goldLeaf-${position})`}
        fillOpacity="0.45"
        stroke="#9E7B3B"
        strokeWidth="0.8"
      />
      <path d="M16 104C16 92 17 82 18 72" stroke="#8C6A2E" strokeWidth="0.55" strokeOpacity="0.7" />
      <path
        d="M28 84C14 70 18 52 34 46C42 62 38 76 28 84Z"
        fill={`url(#goldLeaf-${position})`}
        fillOpacity="0.52"
        stroke="#9E7B3B"
        strokeWidth="0.8"
      />
      <path d="M28 82C28 70 30 58 33 48" stroke="#8C6A2E" strokeWidth="0.55" strokeOpacity="0.7" />
      <path
        d="M42 64C42 46 56 36 72 40C68 56 54 64 42 64Z"
        fill={`url(#goldLeaf-${position})`}
        fillOpacity="0.45"
        stroke="#9E7B3B"
        strokeWidth="0.8"
      />
      <path d="M44 62C52 54 60 47 70 41" stroke="#8C6A2E" strokeWidth="0.55" strokeOpacity="0.7" />
      <path
        d="M54 44C46 28 54 14 70 12C74 28 66 40 54 44Z"
        fill={`url(#goldLeaf-${position})`}
        fillOpacity="0.5"
        stroke="#9E7B3B"
        strokeWidth="0.8"
      />
      <path d="M55 42C59 31 63 21 69 14" stroke="#8C6A2E" strokeWidth="0.55" strokeOpacity="0.7" />
      <path
        d="M78 28C76 14 88 4 104 6C100 20 90 28 78 28Z"
        fill={`url(#goldLeaf-${position})`}
        fillOpacity="0.48"
        stroke="#9E7B3B"
        strokeWidth="0.8"
      />
      <path d="M79 26C86 19 94 12 102 7" stroke="#8C6A2E" strokeWidth="0.55" strokeOpacity="0.7" />
      <path
        d="M68 50C78 38 96 36 108 44C96 56 80 56 68 50Z"
        fill={`url(#goldLeaf-${position})`}
        fillOpacity="0.42"
        stroke="#9E7B3B"
        strokeWidth="0.8"
      />
      <path
        d="M26 112C38 100 54 100 64 108C52 120 38 120 26 112Z"
        fill={`url(#goldLeaf-${position})`}
        fillOpacity="0.38"
        stroke="#9E7B3B"
        strokeWidth="0.8"
      />

      {/* Tiny botanical blossoms & berries */}
      <circle cx="44" cy="24" r="3" fill="#FFFDF8" stroke="#9E7B3B" strokeWidth="0.7" />
      <circle cx="44" cy="24" r="1.2" fill="#B8924A" />
      <circle cx="38" cy="30" r="1.6" fill="#9E7B3B" fillOpacity="0.7" />
      <circle cx="88" cy="34" r="2.6" fill="#FFFDF8" stroke="#9E7B3B" strokeWidth="0.6" />
      <circle cx="88" cy="34" r="1" fill="#B8924A" />
      <circle cx="114" cy="18" r="1.8" fill="#9E7B3B" fillOpacity="0.65" />
      <circle cx="18" cy="122" r="2" fill="#B8924A" fillOpacity="0.6" />
    </svg>
  );
}

// Keep CornerFiligree alias so existing imports stay clean
export const CornerFiligree = BotanicalCorner;
