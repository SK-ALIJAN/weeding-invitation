import React from "react";
import { Calendar, Clock, Heart, MapPin, Navigation, Phone } from "lucide-react";
import { WeddingDetails } from "@/data/wedding";
import { GuestInviteInput } from "@/lib/generateInvitationPdf";
import {
  BotanicalCorner,
  HeartSwirlDivider,
  OrnamentDivider,
} from "@/components/OrnamentDivider";

export function InvitationPreviewCard({
  wedding,
  guest,
}: {
  wedding: WeddingDetails;
  guest: GuestInviteInput;
}) {
  const displayName = guest.guestName.trim() || "সম্মানিত অতিথি ও পরিবার";
  const addressedTo = guest.salutation.trim()
    ? `${guest.salutation.trim()} ${displayName}`
    : displayName;

  const selectedEvents =
    guest.selectedEventIds.length > 0
      ? wedding.events.filter((e) => guest.selectedEventIds.includes(e.id))
      : wedding.events;

  const boubhatEvent =
    wedding.events.find((e) => e.id === "boubhat") ?? wedding.events[wedding.events.length - 1];
  const note = guest.personalNote.trim() || wedding.defaultInviteNote;

  return (
    <div className="royal-card relative rounded-2xl p-5 sm:p-9 text-center overflow-hidden border border-[#A88340]/50 dark:border-[#D4AF63]/40">
      <BotanicalCorner position="top-left" />
      <BotanicalCorner position="top-right" />
      <BotanicalCorner position="bottom-left" />
      <BotanicalCorner position="bottom-right" />

      <div className="relative z-10">
        {/* Arabic Bismillah */}
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-xl sm:text-2xl font-bold text-[#8C6A2E] dark:text-[#E6C278]"
        >
          {wedding.arabicBismillah}
        </p>
        <p className="mt-0.5 font-display text-xs sm:text-sm text-[#7B6648] dark:text-[#C5B495]">
          {wedding.quranicVerse}
        </p>

        <h3 className="mt-2 font-script text-3xl sm:text-4xl text-[#8C6A2E] dark:text-[#E6C278]">
          শুভ বিবাহের সাদর আমন্ত্রণ
        </h3>

        {/* Nikah Couple + Masjid Silhouette Illustration */}
        <div className="mt-2 mb-2 flex justify-center">
          <div className="w-40 sm:w-48 overflow-hidden rounded-full border border-[#A88340]/35 dark:border-[#D4AF63]/50 bg-[#F9F4EA] p-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/nikah-couple.jpg"
              alt={`${wedding.groom.firstName} ও ${wedding.bride.firstName} নিকাহ চিত্র`}
              className="w-full h-auto object-cover mix-blend-multiply scale-[1.06] rounded-full"
            />
          </div>
        </div>

        {/* Couple Names */}
        <p className="font-script text-3xl sm:text-5xl text-[#8C6A2E] dark:text-[#E6C278] leading-tight">
          {wedding.groom.fullName}{" "}
          <span className="text-xl sm:text-3xl text-[#A88340] dark:text-[#D4AF63] font-display">
            শুভ পরিণয়
          </span>{" "}
          {wedding.bride.fullName}
        </p>
        <HeartSwirlDivider className="mb-3" />

        {/* Guest Highlight Banner */}
        <div className="mt-2 rounded-xl border border-[#A88340]/45 dark:border-[#D4AF63]/40 bg-[#FEFBF5]/90 dark:bg-[#172138]/90 px-4 py-3.5">
          <p className="text-[11px] font-bold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
            সাদর আমন্ত্রণ জ্ঞাপনে
          </p>
          <p className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#4A3B28] dark:text-[#F4EAD6] break-words">
            {addressedTo}
          </p>
          {guest.guestCity.trim() && (
            <p className="mt-0.5 text-xs text-[#7B6648] dark:text-[#C5B495]">
              {guest.guestCity.trim()}
            </p>
          )}
        </div>

        <p className="mt-4 text-xs text-[#6E5A3E] dark:text-[#D5C5A7] leading-relaxed">
          {wedding.tagline}
        </p>

        {/* Groom & Bride Details with Full Address */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="rounded-xl border border-[#A88340]/30 dark:border-[#D4AF63]/30 bg-[#FEFBF5]/90 dark:bg-[#172138]/90 p-3.5">
            <p className="text-[11px] font-bold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
              বর
            </p>
            <h4 className="font-display text-lg font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
              {wedding.groom.fullName}
            </h4>
            <p className="text-xs text-[#5B4A32] dark:text-[#DFD0B5]">
              যত্নে: {wedding.groom.careOf}
            </p>
            <p className="mt-1 text-[11px] text-[#7B6648] dark:text-[#C5B495] leading-relaxed">
              গ্রাম: {wedding.groom.village}, ডাকঘর: {wedding.groom.postOffice}, থানা:{" "}
              {wedding.groom.policeStation}, জেলা: {wedding.groom.district}, পিন -{" "}
              {wedding.groom.pin}
            </p>
          </div>

          <div className="rounded-xl border border-[#A88340]/30 dark:border-[#D4AF63]/30 bg-[#FEFBF5]/90 dark:bg-[#172138]/90 p-3.5">
            <p className="text-[11px] font-bold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
              কনে
            </p>
            <h4 className="font-display text-lg font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
              {wedding.bride.fullName}
            </h4>
            <p className="text-xs text-[#5B4A32] dark:text-[#DFD0B5]">
              যত্নে: {wedding.bride.careOf}
            </p>
            <p className="mt-1 text-[11px] text-[#7B6648] dark:text-[#C5B495] leading-relaxed">
              গ্রাম: {wedding.bride.village}, ডাকঘর: {wedding.bride.postOffice}, থানা:{" "}
              {wedding.bride.policeStation}, জেলা: {wedding.bride.district}, পিন -{" "}
              {wedding.bride.pin}
            </p>
          </div>
        </div>

        <OrnamentDivider variant="heart" className="my-4" />

        {/* 3-Column Marriage / Venue / Protibhoj Block */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start text-center text-xs">
          <div className="flex flex-col items-center">
            <Calendar className="h-4 w-4 text-[#8C6A2E] dark:text-[#E6C278]" />
            <span className="mt-1 font-semibold text-[#5B4A32] dark:text-[#DFD0B5]">
              শুভ বিবাহের দিন
            </span>
            <span className="mt-0.5 text-[#4A3B28] dark:text-[#F4EAD6]">
              {wedding.weddingDateDisplay}
            </span>
            <span className="text-[10px] text-[#7B6648] dark:text-[#C5B495]">০৪ পৌষ ১৪৩৩</span>
          </div>

          <div className="flex flex-col items-center sm:border-x sm:border-[#A88340]/25 dark:sm:border-[#D4AF63]/25 sm:px-2">
            <MapPin className="h-4 w-4 text-[#8C6A2E] dark:text-[#E6C278]" />
            <span className="mt-1 font-semibold text-[#5B4A32] dark:text-[#DFD0B5]">
              বরের বাসভবন
            </span>
            <span className="mt-0.5 font-medium text-[#4A3B28] dark:text-[#F4EAD6]">
              {wedding.venueName}
            </span>
            <span className="text-[10px] text-[#7B6648] dark:text-[#C5B495]">
              {wedding.groom.postOffice}, {wedding.groom.policeStation} • পিন {wedding.groom.pin}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <Heart className="h-4 w-4 text-[#8C6A2E] dark:text-[#E6C278]" />
            <span className="mt-1 font-semibold text-[#5B4A32] dark:text-[#DFD0B5]">
              প্রীতিভোজ / বৌভাত
            </span>
            <span className="mt-0.5 text-[#4A3B28] dark:text-[#F4EAD6]">
              {boubhatEvent ? boubhatEvent.date : "সোমবার, ২১শে ডিসেম্বর ২০২৬"}
            </span>
            <span className="text-[10px] text-[#7B6648] dark:text-[#C5B495]">
              {boubhatEvent ? boubhatEvent.banglaDate : "০৫ পৌষ ১৪৩৩"}
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs text-[#5B4A32] dark:text-[#DFD0B5] max-w-md mx-auto leading-relaxed">
          &ldquo;{note}&rdquo;
        </p>

        {/* Ceremonies List */}
        {selectedEvents.length > 0 && (
          <div className="mt-5 rounded-xl border border-[#A88340]/30 dark:border-[#D4AF63]/30 bg-[#FEFBF5]/95 dark:bg-[#172138]/90 p-4 text-left space-y-2.5">
            <p className="text-center text-xs font-bold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
              বিবাহের অনুষ্ঠানসূচি
            </p>
            {selectedEvents.map((ev) => (
              <div
                key={ev.id}
                className="border-b border-[#A88340]/20 dark:border-[#D4AF63]/20 pb-2 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <span className="font-display text-base font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
                    {ev.title}
                  </span>
                  <span className="text-[11px] font-semibold text-[#8C6A2E] dark:text-[#E6C278]">
                    {ev.date} • {ev.banglaDate}
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-[#7B6648] dark:text-[#C5B495]">
                  <Clock className="h-3 w-3 text-[#A88340] dark:text-[#D4AF63] shrink-0" />
                  {ev.time} — {ev.venue}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Directions */}
        <div className="mt-4 rounded-xl border border-[#A88340]/25 dark:border-[#D4AF63]/30 bg-[#FEFBF5]/85 dark:bg-[#172138]/85 p-3.5 text-left text-xs text-[#5B4A32] dark:text-[#DFD0B5] space-y-1.5">
          <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
            <Navigation className="h-3 w-3" />
            বরের বাসভবনে আসার পথনির্দেশ
          </p>
          {wedding.directions.map((dir) => (
            <p key={dir} className="leading-relaxed">
              • {dir}
            </p>
          ))}
          <a
            href={wedding.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 pt-1 font-semibold text-[#8C6A2E] dark:text-[#E6C278] hover:underline"
          >
            <MapPin className="h-3 w-3" />
            গুগল ম্যাপে অবস্থান দেখুন
          </a>
        </div>

        <OrnamentDivider variant="diamond" className="my-4" />

        <p className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#8C6A2E] dark:text-[#E6C278] mb-2">
          <Phone className="h-3.5 w-3.5" />
          <span>
            {wedding.helpLabel}: {wedding.helpPhone}
          </span>
        </p>

        <p className="text-[11px] font-semibold tracking-wide text-[#5B4A32] dark:text-[#DFD0B5]">
          আপনাদের দোয়া ও সানুগ্রহ উপস্থিতিই আমাদের পরম পাওনা
        </p>
      </div>
    </div>
  );
}
