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
  const displayName = guest.guestName.trim() || "Valued Guest & Family";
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
    <div className="royal-card relative rounded-2xl p-5 sm:p-9 text-center overflow-hidden border border-[#A88340]/50">
      <BotanicalCorner position="top-left" />
      <BotanicalCorner position="top-right" />
      <BotanicalCorner position="bottom-left" />
      <BotanicalCorner position="bottom-right" />

      <div className="relative z-10">
        {/* Arabic Bismillah */}
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-xl sm:text-2xl font-bold text-[#8C6A2E]"
        >
          {wedding.arabicBismillah}
        </p>
        <p className="mt-0.5 font-display text-xs sm:text-sm italic text-[#7B6648]">
          {wedding.quranicVerse}
        </p>

        <h3 className="mt-2 font-script text-4xl sm:text-5xl text-[#8C6A2E]">Save the Date</h3>

        {/* Nikah Couple + Masjid Silhouette Illustration */}
        <div className="mt-1 mb-1 flex justify-center">
          <div className="w-40 sm:w-48 overflow-hidden rounded-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/nikah-couple.jpg"
              alt={`${wedding.groom.firstName} and ${wedding.bride.firstName} Nikah illustration`}
              className="w-full h-auto object-cover mix-blend-multiply scale-[1.06]"
            />
          </div>
        </div>

        {/* Couple Names */}
        <p className="font-script text-3xl sm:text-5xl text-[#8C6A2E] leading-tight">
          {wedding.groom.fullName}{" "}
          <span className="text-2xl sm:text-4xl text-[#A88340]">weds</span>{" "}
          {wedding.bride.fullName}
        </p>
        <HeartSwirlDivider className="mb-3" />

        {/* Guest Highlight Banner */}
        <div className="mt-2 rounded-xl border border-[#A88340]/45 bg-[#FEFBF5]/90 px-4 py-3.5">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8C6A2E]">
            Cordially Inviting
          </p>
          <p className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#4A3B28] break-words">
            {addressedTo}
          </p>
          {guest.guestCity.trim() && (
            <p className="mt-0.5 text-xs italic text-[#7B6648]">{guest.guestCity.trim()}</p>
          )}
        </div>

        <p className="mt-4 text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#6E5A3E]">
          {wedding.tagline}
        </p>

        {/* Groom & Bride Details with Full Address */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="rounded-xl border border-[#A88340]/30 bg-[#FEFBF5]/90 p-3.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8C6A2E]">
              Groom
            </p>
            <h4 className="font-display text-lg font-semibold text-[#4A3B28]">
              {wedding.groom.fullName}
            </h4>
            <p className="text-xs text-[#5B4A32]">C/o. {wedding.groom.careOf}</p>
            <p className="mt-1 text-[11px] text-[#7B6648] leading-relaxed">
              Vill. {wedding.groom.village}, P.O. {wedding.groom.postOffice}, P.S.{" "}
              {wedding.groom.policeStation}, Dist. {wedding.groom.district}, Pin -{" "}
              {wedding.groom.pin}
            </p>
          </div>

          <div className="rounded-xl border border-[#A88340]/30 bg-[#FEFBF5]/90 p-3.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8C6A2E]">
              Bride
            </p>
            <h4 className="font-display text-lg font-semibold text-[#4A3B28]">
              {wedding.bride.fullName}
            </h4>
            <p className="text-xs text-[#5B4A32]">C/o. {wedding.bride.careOf}</p>
            <p className="mt-1 text-[11px] text-[#7B6648] leading-relaxed">
              Vill. {wedding.bride.village}, P.O. {wedding.bride.postOffice}, P.S.{" "}
              {wedding.bride.policeStation}, Dist. {wedding.bride.district}, Pin -{" "}
              {wedding.bride.pin}
            </p>
          </div>
        </div>

        <OrnamentDivider variant="heart" className="my-4" />

        {/* 3-Column Marriage / Venue / Protibhoj Block */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start text-center text-xs">
          <div className="flex flex-col items-center">
            <Calendar className="h-4 w-4 text-[#8C6A2E]" />
            <span className="mt-1 font-semibold uppercase tracking-[0.16em] text-[#5B4A32]">
              Marriage Day
            </span>
            <span className="mt-0.5 text-[#4A3B28]">{wedding.weddingDateDisplay}</span>
            <span className="text-[10px] text-[#7B6648]">04 Poush 1433</span>
          </div>

          <div className="flex flex-col items-center sm:border-x sm:border-[#A88340]/25 sm:px-2">
            <MapPin className="h-4 w-4 text-[#8C6A2E]" />
            <span className="mt-1 font-semibold uppercase tracking-[0.16em] text-[#5B4A32]">
              Groom&apos;s Venue
            </span>
            <span className="mt-0.5 font-medium text-[#4A3B28]">{wedding.venueName}</span>
            <span className="text-[10px] text-[#7B6648]">Guma, Habra • Pin 743704</span>
          </div>

          <div className="flex flex-col items-center">
            <Heart className="h-4 w-4 text-[#8C6A2E]" />
            <span className="mt-1 font-semibold uppercase tracking-[0.16em] text-[#5B4A32]">
              Protibhoj / Boubhat
            </span>
            <span className="mt-0.5 text-[#4A3B28]">
              {boubhatEvent ? boubhatEvent.date : "Monday, 21st December 2026"}
            </span>
            <span className="text-[10px] text-[#7B6648]">
              {boubhatEvent ? boubhatEvent.banglaDate : "05 Poush 1433"}
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs italic text-[#5B4A32] max-w-md mx-auto">
          &ldquo;{note}&rdquo;
        </p>

        {/* Ceremonies List */}
        {selectedEvents.length > 0 && (
          <div className="mt-5 rounded-xl border border-[#A88340]/30 bg-[#FEFBF5]/95 p-4 text-left space-y-2.5">
            <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C6A2E]">
              Wedding Ceremonies
            </p>
            {selectedEvents.map((ev) => (
              <div
                key={ev.id}
                className="border-b border-[#A88340]/20 pb-2 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <span className="font-display text-base font-semibold text-[#4A3B28]">
                    {ev.title}
                  </span>
                  <span className="text-[11px] font-semibold text-[#8C6A2E]">
                    {ev.date} • {ev.banglaDate}
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-[#7B6648]">
                  <Clock className="h-3 w-3 text-[#A88340] shrink-0" />
                  {ev.time} — {ev.venue}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Directions */}
        <div className="mt-4 rounded-xl border border-[#A88340]/25 bg-[#FEFBF5]/85 p-3.5 text-left text-xs text-[#5B4A32] space-y-1.5">
          <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C6A2E]">
            <Navigation className="h-3 w-3" />
            Directions to Groom&apos;s Residence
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
            className="inline-flex items-center gap-1 pt-1 font-semibold text-[#8C6A2E] hover:underline"
          >
            <MapPin className="h-3 w-3" />
            Open Location in Google Maps
          </a>
        </div>

        <OrnamentDivider variant="diamond" className="my-4" />

        <p className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#8C6A2E] mb-2">
          <Phone className="h-3.5 w-3.5" />
          <span>
            {wedding.helpLabel}: {wedding.helpPhone}
          </span>
        </p>

        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5B4A32]">
          Your Duas &amp; Presence Are The Greatest Gift
        </p>
      </div>
    </div>
  );
}
