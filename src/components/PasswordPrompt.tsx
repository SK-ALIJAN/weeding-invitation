"use client";

import React, { useState } from "react";
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck, X } from "lucide-react";
import { BotanicalCorner } from "@/components/OrnamentDivider";
import { toAsciiDigits } from "@/lib/bengaliNumbers";

export const HOST_PASSCODE = "12345";

function PasscodeForm({
  title,
  description,
  onSuccess,
  cancelLabel,
  onCancel,
}: {
  title: string;
  description: string;
  onSuccess: () => void;
  cancelLabel: string;
  onCancel: () => void;
}) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (toAsciiDigits(password.trim()) === HOST_PASSCODE) {
      setError(null);
      setPassword("");
      onSuccess();
    } else {
      setError("ভুল পাসওয়ার্ড। অনুগ্রহ করে আবার চেষ্টা করুন।");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#A88340]/55 dark:border-[#D4AF63]/50 bg-[#FEFBF5] dark:bg-[#172138] text-[#8C6A2E] dark:text-[#E6C278] shadow-xs">
        <Lock className="h-5 w-5" />
      </div>

      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
          {title}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#7B6648] dark:text-[#C5B495]">{description}</p>
      </div>

      <div className="text-left">
        <label
          htmlFor="host-passcode-input"
          className="block text-xs font-semibold tracking-wide text-[#5B4A32] dark:text-[#DFD0B5] mb-1.5"
        >
          পাসওয়ার্ড
        </label>
        <div className="relative">
          <input
            id="host-passcode-input"
            type={showPassword ? "text" : "password"}
            inputMode="numeric"
            autoFocus
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError(null);
            }}
            placeholder="পাসওয়ার্ড লিখুন"
            className="w-full rounded-xl border border-[#A88340]/50 dark:border-[#D4AF63]/40 bg-white dark:bg-[#0D1424] pl-4 pr-11 py-2.5 text-base sm:text-sm text-[#4A3B28] dark:text-[#F4EAD6] placeholder:text-[#A4937A] dark:placeholder:text-[#7D715E] focus:border-[#8C6A2E] dark:focus:border-[#E6C278] focus:outline-none focus:ring-2 focus:ring-[#8C6A2E]/15 dark:focus:ring-[#E6C278]/20"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-y-0 right-0 flex items-center px-3 text-[#7B6648] dark:text-[#C5B495] hover:text-[#4A3B28] dark:hover:text-[#F4EAD6]"
            aria-label={showPassword ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        {error && (
          <p
            className="mt-2.5 rounded-lg border border-rose-200 dark:border-rose-500/35 bg-rose-50/90 dark:bg-rose-950/60 px-3 py-2 text-xs font-medium text-rose-700 dark:text-rose-200"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="w-full sm:flex-1 whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-full border border-[#A88340]/45 dark:border-[#D4AF63]/40 bg-[#FEFBF5] dark:bg-[#172138] px-5 py-2.5 min-h-[46px] text-sm font-medium text-[#5B4A32] dark:text-[#DFD0B5] hover:bg-[#F2E9D8] dark:hover:bg-[#1F2C4A] transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          <span>{cancelLabel}</span>
        </button>
        <button
          type="submit"
          className="w-full sm:flex-1 whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9E7B3B] via-[#8C6A2E] to-[#745621] dark:from-[#C79F4F] dark:via-[#A98237] dark:to-[#866323] px-6 py-2.5 min-h-[46px] text-sm font-semibold text-[#FEFBF5] dark:text-[#0B101D] shadow-md hover:brightness-110 active:scale-[0.99] transition cursor-pointer"
        >
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>খুলুন</span>
        </button>
      </div>
    </form>
  );
}

export function PasswordModal({
  isOpen,
  title,
  description,
  onSuccess,
  onClose,
}: {
  isOpen: boolean;
  title: string;
  description: string;
  onSuccess: () => void;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="royal-card relative w-full max-w-lg rounded-3xl px-6 py-8 sm:px-10 sm:py-9 text-center shadow-2xl border border-[#A88340]/55 dark:border-[#D4AF63]/45 overflow-hidden">
        <BotanicalCorner position="top-left" />
        <BotanicalCorner position="bottom-right" />

        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-20 rounded-full p-2 text-[#7B6648] dark:text-[#C5B495] hover:bg-[#8C6A2E]/10 dark:hover:bg-[#D4AF63]/15 hover:text-[#4A3B28] dark:hover:text-[#F4EAD6] transition"
          aria-label="পাসওয়ার্ড উইন্ডো বন্ধ করুন"
        >
          <X className="h-4 w-4" />
        </button>

        <PasscodeForm
          title={title}
          description={description}
          onSuccess={onSuccess}
          cancelLabel="বাতিল"
          onCancel={onClose}
        />
      </div>
    </div>
  );
}

export function PasswordGateScreen({
  title,
  description,
  onSuccess,
  onBack,
}: {
  title: string;
  description: string;
  onSuccess: () => void;
  onBack: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="royal-card relative w-full max-w-lg rounded-3xl px-6 py-9 sm:px-10 sm:py-10 text-center shadow-2xl border border-[#A88340]/55 dark:border-[#D4AF63]/45 overflow-hidden">
        <BotanicalCorner position="top-left" />
        <BotanicalCorner position="top-right" />
        <BotanicalCorner position="bottom-left" />
        <BotanicalCorner position="bottom-right" />

        <PasscodeForm
          title={title}
          description={description}
          onSuccess={onSuccess}
          cancelLabel="ফিরে যান"
          onCancel={onBack}
        />
      </div>
    </div>
  );
}
