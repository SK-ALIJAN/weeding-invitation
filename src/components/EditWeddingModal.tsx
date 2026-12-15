"use client";

import React, { useState } from "react";
import { RotateCcw, Save, X } from "lucide-react";
import { useWeddingDetails } from "@/context/WeddingContext";
import { PersonDetails, WeddingDetails } from "@/data/wedding";

function PersonEditor({
  title,
  person,
  onChange,
}: {
  title: string;
  person: PersonDetails;
  onChange: (next: PersonDetails) => void;
}) {
  const inputClass =
    "w-full rounded-lg border border-[#A88340]/35 dark:border-[#D4AF63]/35 bg-white dark:bg-[#0D1424] px-3 py-2 text-base sm:text-sm text-[#4A3B28] dark:text-[#F4EAD6] focus:border-[#8C6A2E] dark:focus:border-[#E6C278] focus:outline-none";

  return (
    <div className="rounded-xl border border-[#A88340]/25 dark:border-[#D4AF63]/30 bg-white/80 dark:bg-[#141D33]/90 p-4 space-y-2.5">
      <h3 className="text-xs font-semibold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
        {title}
      </h3>
      <div>
        <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
          সম্পূর্ণ নাম
        </label>
        <input
          type="text"
          required
          value={person.fullName}
          onChange={(e) => {
            const full = e.target.value;
            const first = full.trim().split(/\s+/)[0] || person.firstName;
            onChange({
              ...person,
              fullName: full,
              firstName: first,
              monogram: first.charAt(0).toUpperCase() || person.monogram,
            });
          }}
          className={inputClass}
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
          যত্নে (পিতা / অভিভাবকের নাম)
        </label>
        <input
          type="text"
          value={person.careOf}
          onChange={(e) => onChange({ ...person, careOf: e.target.value })}
          className={inputClass}
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
            গ্রাম
          </label>
          <input
            type="text"
            value={person.village}
            onChange={(e) => onChange({ ...person, village: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
            ডাকঘর
          </label>
          <input
            type="text"
            value={person.postOffice}
            onChange={(e) => onChange({ ...person, postOffice: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
            থানা
          </label>
          <input
            type="text"
            value={person.policeStation}
            onChange={(e) => onChange({ ...person, policeStation: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
            পিন কোড
          </label>
          <input
            type="text"
            value={person.pin}
            onChange={(e) => onChange({ ...person, pin: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
          জেলা
        </label>
        <input
          type="text"
          value={person.district}
          onChange={(e) => onChange({ ...person, district: e.target.value })}
          className={inputClass}
        />
      </div>
    </div>
  );
}

function EditWeddingForm({ onClose }: { onClose: () => void }) {
  const { wedding, updateWedding, resetWedding, isCustomized } = useWeddingDetails();
  const [draft, setDraft] = useState<WeddingDetails>(wedding);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateWedding(draft);
    onClose();
  };

  const inputClass =
    "w-full rounded-lg border border-[#A88340]/35 dark:border-[#D4AF63]/35 bg-white dark:bg-[#0D1424] px-3 py-2 text-base sm:text-sm text-[#4A3B28] dark:text-[#F4EAD6] focus:border-[#8C6A2E] dark:focus:border-[#E6C278] focus:outline-none";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-sm p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-wedding-title"
    >
      <div className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-2xl border border-[#A88340]/45 dark:border-[#D4AF63]/40 bg-[#FEFBF5] dark:bg-[#101829] p-5 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#A88340]/25 dark:border-[#D4AF63]/25 pb-4">
          <div>
            <h2
              id="edit-wedding-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#5B4A32] dark:text-[#F4EAD6]"
            >
              বিবাহের তথ্য সম্পাদনা করুন
            </h2>
            <p className="text-xs sm:text-sm text-[#7B6648] dark:text-[#C5B495] mt-1">
              এখানে করা পরিবর্তন এই আমন্ত্রণ পৃষ্ঠা এবং অতিথি PDF নির্মাতা উভয় স্থানেই প্রয়োগ হবে।
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#7B6648] dark:text-[#C5B495] hover:bg-[#8C6A2E]/10 dark:hover:bg-[#D4AF63]/15 hover:text-[#5B4A32] dark:hover:text-[#F4EAD6] transition"
            aria-label="উইন্ডো বন্ধ করুন"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PersonEditor
              title="বরের তথ্য"
              person={draft.groom}
              onChange={(groom) => setDraft({ ...draft, groom })}
            />
            <PersonEditor
              title="কনের তথ্য"
              person={draft.bride}
              onChange={(bride) => setDraft({ ...draft, bride })}
            />
          </div>

          <div className="rounded-xl border border-[#A88340]/25 dark:border-[#D4AF63]/30 bg-white/80 dark:bg-[#141D33]/90 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
                বিবাহের তারিখ
              </label>
              <input
                type="text"
                required
                value={draft.weddingDateDisplay}
                onChange={(e) => setDraft({ ...draft, weddingDateDisplay: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
                বাংলা তারিখ
              </label>
              <input
                type="text"
                value={draft.banglaDateDisplay}
                onChange={(e) => setDraft({ ...draft, banglaDateDisplay: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
                অনুষ্ঠানস্থলের নাম
              </label>
              <input
                type="text"
                required
                value={draft.venueName}
                onChange={(e) => setDraft({ ...draft, venueName: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
                অনুষ্ঠানস্থলের ঠিকানা
              </label>
              <input
                type="text"
                required
                value={draft.venueAddress}
                onChange={(e) => setDraft({ ...draft, venueAddress: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5] mb-1">
                সাহায্য ও যোগাযোগ নম্বর
              </label>
              <input
                type="tel"
                value={draft.helpPhone}
                onChange={(e) => setDraft({ ...draft, helpPhone: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {isCustomized ? (
              <button
                type="button"
                onClick={() => {
                  resetWedding();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#8C6A2E]/35 dark:border-[#D4AF63]/40 px-4 py-2 text-xs font-medium text-[#8C6A2E] dark:text-[#E6C278] hover:bg-[#8C6A2E]/5 dark:hover:bg-[#D4AF63]/10 transition cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                পূর্বাবস্থায় ফিরিয়ে আনুন
              </button>
            ) : (
              <span className="text-xs text-[#7B6648] dark:text-[#C5B495]">
                আপনার ব্রাউজারে স্থানীয়ভাবে সংরক্ষিত
              </span>
            )}
            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[#A88340]/40 dark:border-[#D4AF63]/40 px-4 py-2 text-sm font-medium text-[#5B4A32] dark:text-[#DFD0B5] hover:bg-[#F2E9D8] dark:hover:bg-[#1D2840] transition cursor-pointer"
              >
                বাতিল
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#8C6A2E] dark:bg-[#C79F4F] px-5 py-2 text-sm font-semibold text-[#FEFBF5] dark:text-[#0B101D] hover:bg-[#725522] dark:hover:bg-[#D9B365] transition shadow-md cursor-pointer"
              >
                <Save className="h-4 w-4" />
                সংরক্ষণ করুন
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export function EditWeddingModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;
  return <EditWeddingForm onClose={onClose} />;
}
