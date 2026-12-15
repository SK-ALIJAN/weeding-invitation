"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/40 bg-[#FEFCF7] dark:border-[#D4AF63]/40 dark:bg-[#141C2E]/90 px-2.5 sm:px-3 py-1.5 text-xs font-medium text-[#5B4A32] dark:text-[#F3DFB4] hover:bg-[#F2E9D8] dark:hover:bg-[#1D2840] transition cursor-pointer shadow-xs ${className}`}
      title={isDark ? "লাইট মোডে পরিবর্তন করুন" : "ডার্ক মোডে পরিবর্তন করুন"}
      aria-label={isDark ? "লাইট মোডে পরিবর্তন করুন" : "ডার্ক মোডে পরিবর্তন করুন"}
    >
      {isDark ? (
        <>
          <Sun className="h-3.5 w-3.5 text-[#E8C77B]" />
          <span className="hidden sm:inline">লাইট</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-[#8C6A2E]" />
          <span className="hidden sm:inline">ডার্ক</span>
        </>
      )}
    </button>
  );
}
