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
  return (
    <div className="rounded-xl border border-[#A88340]/25 bg-white/80 p-4 space-y-2.5">
      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A2E]">
        {title}
      </h3>
      <div>
        <label className="block text-xs font-medium text-[#5B4A32] mb-1">Full Name</label>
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
          className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-[#5B4A32] mb-1">C/o (Father&apos;s Name)</label>
        <input
          type="text"
          value={person.careOf}
          onChange={(e) => onChange({ ...person, careOf: e.target.value })}
          className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-medium text-[#5B4A32] mb-1">Village</label>
          <input
            type="text"
            value={person.village}
            onChange={(e) => onChange({ ...person, village: e.target.value })}
            className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#5B4A32] mb-1">P.O.</label>
          <input
            type="text"
            value={person.postOffice}
            onChange={(e) => onChange({ ...person, postOffice: e.target.value })}
            className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-medium text-[#5B4A32] mb-1">P.S.</label>
          <input
            type="text"
            value={person.policeStation}
            onChange={(e) => onChange({ ...person, policeStation: e.target.value })}
            className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#5B4A32] mb-1">Pin</label>
          <input
            type="text"
            value={person.pin}
            onChange={(e) => onChange({ ...person, pin: e.target.value })}
            className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-[#5B4A32] mb-1">District</label>
        <input
          type="text"
          value={person.district}
          onChange={(e) => onChange({ ...person, district: e.target.value })}
          className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-sm p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-wedding-title"
    >
      <div className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-2xl border border-[#A88340]/45 bg-[#FEFBF5] p-5 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#A88340]/25 pb-4">
          <div>
            <h2
              id="edit-wedding-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#5B4A32]"
            >
              Customize Wedding Details
            </h2>
            <p className="text-xs sm:text-sm text-[#7B6648] mt-1">
              Updates apply to both this invitation page and the Guest PDF Generator.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#7B6648] hover:bg-[#8C6A2E]/10 hover:text-[#5B4A32] transition"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PersonEditor
              title="Groom Details"
              person={draft.groom}
              onChange={(groom) => setDraft({ ...draft, groom })}
            />
            <PersonEditor
              title="Bride Details"
              person={draft.bride}
              onChange={(bride) => setDraft({ ...draft, bride })}
            />
          </div>

          <div className="rounded-xl border border-[#A88340]/25 bg-white/80 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#5B4A32] mb-1">
                Marriage Date Display
              </label>
              <input
                type="text"
                required
                value={draft.weddingDateDisplay}
                onChange={(e) => setDraft({ ...draft, weddingDateDisplay: e.target.value })}
                className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5B4A32] mb-1">
                Bangla Date Display
              </label>
              <input
                type="text"
                value={draft.banglaDateDisplay}
                onChange={(e) => setDraft({ ...draft, banglaDateDisplay: e.target.value })}
                className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5B4A32] mb-1">Venue Name</label>
              <input
                type="text"
                required
                value={draft.venueName}
                onChange={(e) => setDraft({ ...draft, venueName: e.target.value })}
                className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5B4A32] mb-1">Venue Address</label>
              <input
                type="text"
                required
                value={draft.venueAddress}
                onChange={(e) => setDraft({ ...draft, venueAddress: e.target.value })}
                className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#5B4A32] mb-1">
                Help / Contact Number
              </label>
              <input
                type="tel"
                value={draft.helpPhone}
                onChange={(e) => setDraft({ ...draft, helpPhone: e.target.value })}
                className="w-full rounded-lg border border-[#A88340]/35 bg-white px-3 py-2 text-base sm:text-sm focus:border-[#8C6A2E] focus:outline-none"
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
                className="inline-flex items-center gap-1.5 rounded-full border border-[#8C6A2E]/35 px-4 py-2 text-xs font-medium text-[#8C6A2E] hover:bg-[#8C6A2E]/5 transition"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset to Default
              </button>
            ) : (
              <span className="text-xs text-[#7B6648]">Saved locally in your browser</span>
            )}
            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[#A88340]/40 px-4 py-2 text-sm font-medium text-[#5B4A32] hover:bg-[#F2E9D8] transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#8C6A2E] px-5 py-2 text-sm font-medium text-[#FEFBF5] hover:bg-[#725522] transition shadow-md"
              >
                <Save className="h-4 w-4" />
                Save Details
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
