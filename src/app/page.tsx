"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Edit3,
  FileText,
  Heart,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Users,
} from "lucide-react";
import { useWeddingDetails } from "@/context/WeddingContext";
import {
  BotanicalCorner,
  HeartSwirlDivider,
  OrnamentDivider,
} from "@/components/OrnamentDivider";
import { CountdownTimer } from "@/components/CountdownTimer";
import { EditWeddingModal } from "@/components/EditWeddingModal";
import { WelcomeSplash } from "@/components/WelcomeSplash";
import { PasswordModal } from "@/components/PasswordPrompt";

export default function HomePage() {
  const { wedding } = useWeddingDetails();
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [splashOpen, setSplashOpen] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleCloseSplash = () => {
    setSplashOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const boubhatEvent =
    wedding.events.find((e) => e.id === "boubhat") ?? wedding.events[wedding.events.length - 1];

  return (
    <div className="min-h-screen flex flex-col">
      <WelcomeSplash
        wedding={wedding}
        isOpen={splashOpen}
        onClose={handleCloseSplash}
      />
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#A88340]/25 bg-[#F9F4EA]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#A88340]/55 bg-[#FEFBF5] font-display text-xs sm:text-sm font-semibold text-[#8C6A2E] shadow-xs">
              {wedding.groom.monogram}&amp;{wedding.bride.monogram}
            </span>
            <span className="font-script text-2xl sm:text-3xl text-[#8C6A2E] truncate pt-0.5">
              {wedding.groom.firstName} weds {wedding.bride.firstName}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.16em] font-medium text-[#5B4A32]">
            <a href="#couple" className="hover:text-[#8C6A2E] transition">
              Bride &amp; Groom
            </a>
            <a href="#ceremonies" className="hover:text-[#8C6A2E] transition">
              Ceremonies
            </a>
            <a href="#venue" className="hover:text-[#8C6A2E] transition">
              Address &amp; Route
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSplashOpen(true)}
              className="inline-flex items-center gap-1 rounded-full border border-[#A88340]/35 bg-[#FEFCF7] px-2.5 sm:px-3 py-1.5 text-xs font-medium text-[#7B6648] hover:text-[#5B4A32] hover:bg-[#F2E9D8] transition"
              title="Replay welcome splash screen"
              aria-label="Replay welcome splash screen"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#8C6A2E]" />
              <span className="hidden sm:inline">Welcome</span>
            </button>
            <button
              type="button"
              onClick={() => setPasswordOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#A88340]/45 bg-[#FEFCF7] px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#5B4A32] hover:bg-[#F2E9D8] transition shadow-xs"
            >
              <Edit3 className="h-3.5 w-3.5 text-[#8C6A2E]" />
              <span>Edit Details</span>
            </button>
          </div>
        </div>

        {/* Mobile Quick Nav */}
        <nav className="flex md:hidden items-center justify-center gap-4 border-t border-[#A88340]/15 px-4 py-2 text-[11px] uppercase tracking-[0.14em] font-medium text-[#5B4A32]">
          <a href="#couple" className="hover:text-[#8C6A2E] transition">
            Bride &amp; Groom
          </a>
          <span className="text-[#A88340]/60">◆</span>
          <a href="#ceremonies" className="hover:text-[#8C6A2E] transition">
            Ceremonies
          </a>
          <span className="text-[#A88340]/60">◆</span>
          <a href="#venue" className="hover:text-[#8C6A2E] transition">
            Address &amp; Route
          </a>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Card — compact & balanced above the fold */}
        <section className="relative px-3.5 sm:px-6 pt-4 pb-8 sm:pt-7 sm:pb-12">
          <div className="mx-auto max-w-4xl">
            <div className="royal-card relative rounded-3xl px-5 py-7 sm:px-12 sm:py-9 text-center overflow-hidden">
              <BotanicalCorner position="top-left" />
              <BotanicalCorner position="top-right" />
              <BotanicalCorner position="bottom-left" />
              <BotanicalCorner position="bottom-right" />

              <div className="relative z-10">
                {/* Arabic Bismillah Calligraphy */}
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-xl sm:text-2xl font-bold text-[#8C6A2E] leading-[1.75]"
                >
                  {wedding.arabicBismillah}
                </p>

                <p className="mt-1 font-display text-xs sm:text-sm italic tracking-wide text-[#7B6648]">
                  {wedding.quranicVerse}
                </p>

                <p className="mt-2 font-script text-4xl sm:text-5xl text-[#8C6A2E] leading-none">
                  Save the Date
                </p>

                {/* Faceless Muslim Couple + Masjid Dome + Daisy Wreath Artwork (cropped tightly to remove blank canvas margins) */}
                <div className="my-3 flex justify-center">
                  <div className="w-40 h-44 sm:w-48 sm:h-52 overflow-hidden rounded-t-full rounded-b-2xl border border-[#A88340]/35 bg-[#F9F4EA]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/nikah-couple.jpg"
                      alt={`${wedding.groom.firstName} and ${wedding.bride.firstName} Nikah illustration`}
                      className="h-full w-full object-cover object-center mix-blend-multiply scale-[1.14]"
                    />
                  </div>
                </div>

                {/* Couple Names Headline */}
                <h1 className="font-script text-[2.3rem] sm:text-5xl text-[#8C6A2E] leading-tight break-words px-2">
                  <span>{wedding.groom.fullName}</span>{" "}
                  <span className="block sm:inline text-2xl sm:text-4xl text-[#A88340] mx-1">
                    weds
                  </span>{" "}
                  <span>{wedding.bride.fullName}</span>
                </h1>

                <HeartSwirlDivider className="mt-0.5 mb-2.5" />

                <p className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#6E5A3E] max-w-xl mx-auto leading-relaxed">
                  {wedding.tagline}
                </p>

                <OrnamentDivider variant="heart" className="my-4" />

                {/* 3-Column Marriage / Venue / Protibhoj Summary Block */}
                <div className="mx-auto max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 items-start text-center">
                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#A88340]/45 bg-[#FEFBF5] text-[#8C6A2E]">
                      <Calendar className="h-3.5 w-3.5" />
                    </div>
                    <span className="mt-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5B4A32]">
                      Marriage Day
                    </span>
                    <span className="mt-0.5 text-xs sm:text-sm font-medium text-[#4A3B28]">
                      {wedding.weddingDateDisplay}
                    </span>
                    <span className="text-[11px] text-[#7B6648]">04 Poush 1433 (Bangla)</span>
                  </div>

                  <div className="flex flex-col items-center sm:border-x sm:border-[#A88340]/25 sm:px-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#A88340]/45 bg-[#FEFBF5] text-[#8C6A2E]">
                      <MapPin className="h-3.5 w-3.5" />
                    </div>
                    <span className="mt-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5B4A32]">
                      Groom&apos;s Residence
                    </span>
                    <span className="mt-0.5 text-xs sm:text-sm font-semibold text-[#4A3B28]">
                      {wedding.venueName}
                    </span>
                    <span className="text-[11px] text-[#7B6648]">
                      P.O. {wedding.groom.postOffice}, P.S. {wedding.groom.policeStation}
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#A88340]/45 bg-[#FEFBF5] text-[#8C6A2E]">
                      <Heart className="h-3.5 w-3.5" />
                    </div>
                    <span className="mt-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5B4A32]">
                      Protibhoj / Boubhat
                    </span>
                    <span className="mt-0.5 text-xs sm:text-sm font-medium text-[#4A3B28]">
                      {boubhatEvent ? boubhatEvent.date : "Monday, 21st December 2026"}
                    </span>
                    <span className="text-[11px] text-[#7B6648]">
                      {boubhatEvent ? boubhatEvent.banglaDate : "05 Poush 1433 (Bangla)"}
                    </span>
                  </div>
                </div>

                <OrnamentDivider variant="diamond" className="my-4" />

                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#5B4A32]">
                  Your Duas &amp; Presence Are The Greatest Gift
                </p>

                <div className="mt-4">
                  <CountdownTimer targetISO={wedding.weddingDateISO} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bride & Groom Details Section */}
        <section id="couple" className="px-4 sm:px-6 py-8 sm:py-12">
          <div className="mx-auto max-w-5xl">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#8C6A2E]">
                Two Families United in Faith
              </span>
              <h2 className="mt-2 font-script text-4xl sm:text-6xl text-[#8C6A2E]">
                The Groom &amp; The Bride
              </h2>
              <HeartSwirlDivider className="mt-1" />
            </div>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Groom Card */}
              <article className="royal-card relative rounded-2xl p-7 sm:p-10 text-center overflow-hidden">
                <BotanicalCorner position="top-left" />
                <BotanicalCorner position="bottom-right" />
                <div className="relative z-10">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#A88340]/55 bg-[#FEFBF5] font-script text-4xl text-[#8C6A2E] shadow-xs">
                    {wedding.groom.monogram}
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8C6A2E]">
                    The Groom
                  </p>
                  <h3 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#4A3B28]">
                    {wedding.groom.fullName}
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#7B6648]">
                    C/o. {wedding.groom.careOf}
                  </p>

                  <OrnamentDivider variant="heart" className="my-5" />

                  <dl className="mx-auto max-w-xs space-y-1.5 text-sm text-[#5B4A32] text-left bg-[#FEFBF5]/85 rounded-xl border border-[#A88340]/25 p-4">
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E]">Vill.:</dt>
                      <dd className="text-right">{wedding.groom.village}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E]">P.O.:</dt>
                      <dd className="text-right">{wedding.groom.postOffice}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E]">P.S.:</dt>
                      <dd className="text-right">{wedding.groom.policeStation}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E]">Dist.:</dt>
                      <dd className="text-right">{wedding.groom.district}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E]">Pin:</dt>
                      <dd className="text-right font-medium">{wedding.groom.pin}</dd>
                    </div>
                  </dl>
                </div>
              </article>

              {/* Bride Card */}
              <article className="royal-card relative rounded-2xl p-7 sm:p-10 text-center overflow-hidden">
                <BotanicalCorner position="top-right" />
                <BotanicalCorner position="bottom-left" />
                <div className="relative z-10">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#A88340]/55 bg-[#FEFBF5] font-script text-4xl text-[#8C6A2E] shadow-xs">
                    {wedding.bride.monogram}
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8C6A2E]">
                    The Bride
                  </p>
                  <h3 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#4A3B28]">
                    {wedding.bride.fullName}
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#7B6648]">
                    C/o. {wedding.bride.careOf}
                  </p>

                  <OrnamentDivider variant="heart" className="my-5" />

                  <dl className="mx-auto max-w-xs space-y-1.5 text-sm text-[#5B4A32] text-left bg-[#FEFBF5]/85 rounded-xl border border-[#A88340]/25 p-4">
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E]">Vill.:</dt>
                      <dd className="text-right">{wedding.bride.village}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E]">P.O.:</dt>
                      <dd className="text-right">{wedding.bride.postOffice}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E]">P.S.:</dt>
                      <dd className="text-right">{wedding.bride.policeStation}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E]">Dist.:</dt>
                      <dd className="text-right">{wedding.bride.district}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E]">Pin:</dt>
                      <dd className="text-right font-medium">{wedding.bride.pin}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            </div>

            {/* Quranic Verse / Dua Banner */}
            <div className="mt-8 royal-card rounded-2xl px-6 py-8 sm:px-12 text-center border border-[#A88340]/45">
              <Heart className="h-5 w-5 text-[#8C6A2E] mx-auto mb-3" />
              <p className="font-display text-xl sm:text-2xl italic leading-relaxed text-[#4A3B28] max-w-3xl mx-auto">
                {wedding.coupleStory}
              </p>
              <p className="mt-3 text-xs text-[#7B6648]">{wedding.blessingLine}</p>
            </div>
          </div>
        </section>

        {/* 3 Ceremonies Section: Haldi, Marriage, Protibhoj / Boubhat */}
        <section id="ceremonies" className="px-4 sm:px-6 py-10 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#8C6A2E]">
                Insha&apos;Allah • Auspicious Schedule
              </span>
              <h2 className="mt-2 font-script text-4xl sm:text-6xl text-[#8C6A2E]">
                Wedding Ceremonies
              </h2>
              <HeartSwirlDivider className="mt-1" />
            </div>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6">
              {wedding.events.map((ev, index) => (
                <div
                  key={ev.id}
                  className="royal-card rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/35 bg-[#FEFBF5] px-3 py-1 text-xs font-semibold text-[#8C6A2E]">
                        <Sparkles className="h-3.5 w-3.5 text-[#A88340]" />
                        Day 0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#4A3B28]">
                      {ev.title}
                    </h3>
                    <p className="text-sm italic text-[#7B6648] mt-0.5">{ev.subtitle}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#A88340]/25 space-y-2 text-sm text-[#5B4A32]">
                    <div className="flex items-start gap-2.5">
                      <Calendar className="h-4 w-4 text-[#8C6A2E] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#4A3B28]">{ev.date}</p>
                        <p className="text-xs text-[#8C6A2E] font-medium">{ev.banglaDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-[#8C6A2E] shrink-0" />
                      <span>{ev.time}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="h-4 w-4 text-[#8C6A2E] shrink-0 mt-0.5" />
                      <span className="text-xs leading-relaxed">{ev.venue}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Groom's House Venue & Toto Directions + Family Hosts */}
        <section id="venue" className="px-4 sm:px-6 py-10 sm:py-16">
          <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 royal-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C6A2E]">
                  Groom&apos;s House Venue &amp; Directions
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#4A3B28]">
                  {wedding.venueName}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#5B4A32] leading-relaxed">
                  {wedding.venueAddress}
                </p>

                <div className="mt-5 rounded-xl border border-[#A88340]/30 bg-[#FEFBF5]/90 p-4 space-y-2.5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A2E]">
                    <Navigation className="h-3.5 w-3.5" />
                    How to Reach (12 Min by Toto)
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#4A3B28]">
                    {wedding.directions.map((dir) => (
                      <li key={dir} className="flex items-start gap-2">
                        <span className="text-[#8C6A2E] font-bold">•</span>
                        <span>{dir}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={wedding.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#8C6A2E]/45 bg-[#FEFBF5] px-5 py-2.5 text-sm font-medium text-[#5B4A32] hover:bg-[#8C6A2E] hover:text-[#FEFBF5] transition"
                >
                  <MapPin className="h-4 w-4" />
                  Open Location in Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 royal-card rounded-2xl p-7 sm:p-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C6A2E]">
                With Warm Regards &amp; Duas
              </span>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#4A3B28]">
                Inviting Families
              </h3>
              <ul className="mt-4 space-y-4">
                {wedding.rsvpContacts.map((contact) => (
                  <li
                    key={contact.name}
                    className="flex flex-col gap-1 border-b border-[#A88340]/20 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <p className="flex items-center gap-2 text-sm font-semibold text-[#4A3B28]">
                      <Users className="h-4 w-4 text-[#8C6A2E] shrink-0" />
                      {contact.name}
                    </p>
                    <p className="text-xs text-[#7B6648] pl-6">
                      {contact.relation} • {contact.phone}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-[#8C6A2E]/35 bg-[#FEFBF5] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C6A2E]">
                  {wedding.helpLabel}
                </p>
                <a
                  href={`tel:+91${wedding.helpPhone.replace(/[^\d]/g, "")}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-base font-semibold text-[#4A3B28] hover:text-[#8C6A2E] transition"
                >
                  <Phone className="h-4 w-4 text-[#8C6A2E]" />
                  <span>{wedding.helpPhone}</span>
                </a>
                <p className="mt-0.5 text-[11px] text-[#7B6648]">
                  Call for directions, schedule, or any assistance
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-[#A88340]/25 bg-[#FEFBF5]/85 p-4 text-xs text-[#5B4A32] leading-relaxed">
                <p className="font-semibold text-[#8C6A2E] uppercase tracking-[0.14em] mb-1">
                  Protibhoj / Boubhat Date
                </p>
                <p>English: Monday, 21st December 2026</p>
                <p>Bangla: 05 Poush 1433</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Warm Champagne & Antique Gold Footer with CTA Button */}
      <footer className="mt-10 border-t border-[#A88340]/35 bg-gradient-to-b from-[#F2E9D8] to-[#E9DEC8] text-[#4A3B28]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#A88340]/55 bg-[#FEFBF5] font-display text-lg font-semibold text-[#8C6A2E] shadow-xs">
            {wedding.groom.monogram}&amp;{wedding.bride.monogram}
          </div>

          <h2 className="mt-4 font-script text-4xl sm:text-5xl text-[#8C6A2E]">
            Send a Personalized Nikah Invitation
          </h2>
          <p className="mt-2 max-w-xl mx-auto text-sm sm:text-base text-[#5B4A32]">
            Create a custom invitation PDF for your guests using{" "}
            <span className="font-semibold text-[#4A3B28]">
              {wedding.groom.fullName} &amp; {wedding.bride.fullName}&apos;s
            </span>{" "}
            details, preview the PDF, and share directly on WhatsApp.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/invite"
              className="group w-full sm:w-auto justify-center inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#9E7B3B] via-[#8C6A2E] to-[#745621] px-6 sm:px-8 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-[#FEFBF5] shadow-lg hover:brightness-110 active:scale-[0.99] transition"
            >
              <FileText className="h-5 w-5 shrink-0" />
              <span>Create Guest Invitation (PDF &amp; WhatsApp)</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 pt-6 border-t border-[#A88340]/25 flex flex-col items-center justify-center gap-2.5 text-xs text-[#6E5A3E]">
            <span>
              {wedding.groom.fullName} &amp; {wedding.bride.fullName} • {wedding.weddingDateDisplay}
            </span>
            <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-[#5B4A32]">
              <span>Developed by</span>
              <a
                href="https://in.linkedin.com/in/alijan786"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#8C6A2E] hover:underline underline-offset-4 transition"
              >
                Sk Alijan
              </a>
              <span>with</span>
              <Heart className="h-3.5 w-3.5 text-[#8C6A2E] fill-[#8C6A2E]" aria-label="love" />
            </p>
          </div>
        </div>
      </footer>

      <PasswordModal
        isOpen={passwordOpen}
        title="Host Password Required"
        description="Please enter the host password to edit wedding details."
        onClose={() => setPasswordOpen(false)}
        onSuccess={() => {
          setPasswordOpen(false);
          setEditOpen(true);
        }}
      />
      <EditWeddingModal isOpen={editOpen} onClose={() => setEditOpen(false)} />
    </div>
  );
}
