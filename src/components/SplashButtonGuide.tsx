"use client";

import React from "react";

/**
 * Cute innocent peekaboo baby bear cub hiding directly behind the top edge
 * of the Open Invitation button, with its chubby paws gripping the rim and
 * pointing down at the button to guide the user to click.
 */
export function SplashButtonPeekabooHead({ onClick }: { onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className="animate-guide-bob pointer-events-auto absolute right-6 sm:right-8 -top-9 sm:-top-10 z-[5] select-none cursor-pointer"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 88 64"
        className="h-12 w-16 sm:h-14 sm:w-[74px] drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="babyCubHead" cx="48%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#FFFBF0" />
            <stop offset="65%" stopColor="#F5DFB5" />
            <stop offset="100%" stopColor="#DEC089" />
          </radialGradient>
        </defs>

        {/* Left & Right Round Baby Bear Ears */}
        <circle cx="24" cy="20" r="9.5" fill="#EBD09B" stroke="#6E511E" strokeWidth="2" />
        <circle cx="24.5" cy="20.5" r="5" fill="#F4A89E" fillOpacity="0.55" />

        <circle cx="64" cy="20" r="9.5" fill="#EBD09B" stroke="#6E511E" strokeWidth="2" />
        <circle cx="63.5" cy="20.5" r="5" fill="#F4A89E" fillOpacity="0.55" />

        {/* Chubby Baby Head & Shoulders (lower part tucks behind the button) */}
        <path
          d="M21 58C21 48 25 44 44 44C63 44 67 48 67 58"
          fill="#EBD09B"
          stroke="#6E511E"
          strokeWidth="2"
        />
        <ellipse
          cx="44"
          cy="34"
          rx="23.5"
          ry="19.5"
          fill="url(#babyCubHead)"
          stroke="#6E511E"
          strokeWidth="2.1"
        />

        {/* Soft Snout / Muzzle */}
        <ellipse cx="44" cy="39.5" rx="8.5" ry="6" fill="#FFFDF7" />

        {/* Gentle Innocent Eyebrows */}
        <path
          d="M30.5 24.5C32.2 23.2 34.4 23 36 23.6"
          stroke="#7A5A24"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M57.5 24.5C55.8 23.2 53.6 23 52 23.6"
          stroke="#7A5A24"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Big Glossy Innocent Baby Eyes */}
        <g className="animate-guide-blink">
          <circle cx="34.5" cy="31.5" r="4" fill="#362412" />
          <circle cx="35.9" cy="30" r="1.5" fill="#FFFFFF" />
          <circle cx="33.2" cy="32.9" r="0.75" fill="#FFFFFF" fillOpacity="0.85" />

          <circle cx="53.5" cy="31.5" r="4" fill="#362412" />
          <circle cx="54.9" cy="30" r="1.5" fill="#FFFFFF" />
          <circle cx="52.2" cy="32.9" r="0.75" fill="#FFFFFF" fillOpacity="0.85" />
        </g>

        {/* Soft Rosy Baby Blush */}
        <ellipse cx="27.2" cy="37" rx="4" ry="2.2" fill="#F28482" fillOpacity="0.58" />
        <ellipse cx="60.8" cy="37" rx="4" ry="2.2" fill="#F28482" fillOpacity="0.58" />

        {/* Tiny Cute Nose & Innocent Smile */}
        <ellipse cx="44" cy="36.8" rx="2.6" ry="1.8" fill="#5C4115" />
        <path
          d="M40.8 40.2C42 41.8 43.2 41.6 44 40.3C44.8 41.6 46 41.8 47.2 40.2"
          stroke="#5C4115"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/**
 * Foreground chubby baby paws & pointing finger resting on top of the button rim
 * so the baby looks like it is holding onto the button from behind and tapping it.
 */
export function SplashButtonPeekabooPaws({ onClick }: { onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className="pointer-events-none absolute right-5 sm:right-7 -top-2.5 sm:-top-3 z-20 select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 96 42"
        className="h-9 w-20 sm:h-10 sm:w-22 drop-shadow-[0_3px_6px_rgba(0,0,0,0.28)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left Chubby Baby Paw Gripping the Top Rim of the Button */}
        <ellipse cx="22" cy="11" rx="7" ry="5.5" fill="#FFF7E2" stroke="#6E511E" strokeWidth="1.9" />
        <line x1="19.5" y1="8.5" x2="19.5" y2="12" stroke="#9E7B3B" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="24.5" y1="8.5" x2="24.5" y2="12" stroke="#9E7B3B" strokeWidth="1.2" strokeLinecap="round" />

        {/* Animated Right Pointing Hand Tapping Down onto the Button */}
        <g className="animate-guide-point">
          {/* Tap Ripple Ring on Button Edge */}
          <circle
            cx="64"
            cy="28"
            r="6.5"
            stroke="#FFF3C4"
            strokeWidth="1.6"
            className="animate-guide-tap-ring"
          />
          {/* Crisp Cartoon Hand Pointing Down at the Button */}
          <path
            d="M64 31C61.8 31 60.5 29.4 60.5 27V19.5C58.9 20 57.1 19.2 56.6 17.5C54.9 17.7 53.5 16.5 53.3 14.8C51.9 14.7 50.8 13.4 51 11.7L51.8 7C52.4 3.8 55.3 2 58.9 2H62.9C66.6 2 69 4.7 69 8.7V16L72.2 18.2C73.6 19.2 73.7 21.2 72.3 22.4C71 23.5 69.1 23.1 67.6 21.6V27C67.6 29.4 66.2 31 64 31Z"
            fill="#FFF9E6"
            stroke="#5C4115"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="60.5" y1="16" x2="60.5" y2="11.5" stroke="#8C6A2E" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="56.9" y1="15" x2="57.1" y2="10.8" stroke="#8C6A2E" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
