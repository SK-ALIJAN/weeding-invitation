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
import { ThemeToggle } from "@/components/ThemeToggle";
import { MusicToggle } from "@/components/MusicToggle";
import { toAsciiDigits, toBengaliDigits } from "@/lib/bengaliNumbers";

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

  const telHref = `tel:+91${toAsciiDigits(wedding.helpPhone).replace(/[^\d]/g, "")}`;

  return (
    <div className="min-h-screen flex flex-col">
      <WelcomeSplash
        wedding={wedding}
        isOpen={splashOpen}
        onClose={handleCloseSplash}
      />
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#A88340]/25 dark:border-[#D4AF63]/25 bg-[#F9F4EA]/95 dark:bg-[#0B1120]/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[#A88340]/55 dark:border-[#D4AF63]/55 bg-[#FEFBF5] dark:bg-[#172138] px-1 font-display text-[10px] sm:text-xs font-semibold leading-none whitespace-nowrap text-[#8C6A2E] dark:text-[#E6C278] shadow-xs">
              {wedding.groom.monogram} ও {wedding.bride.monogram}
            </span>
            <span className="font-script text-xl sm:text-2xl text-[#8C6A2E] dark:text-[#E6C278] truncate pt-0.5">
              {wedding.groom.firstName} ও {wedding.bride.firstName}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs sm:text-sm font-medium text-[#5B4A32] dark:text-[#DFD0B5]">
            <a href="#couple" className="hover:text-[#8C6A2E] dark:hover:text-[#E6C278] transition">
              বর ও কনে
            </a>
            <a href="#ceremonies" className="hover:text-[#8C6A2E] dark:hover:text-[#E6C278] transition">
              অনুষ্ঠানসূচি
            </a>
            <a href="#venue" className="hover:text-[#8C6A2E] dark:hover:text-[#E6C278] transition">
              ঠিকানা ও যাতায়াত
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <MusicToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setSplashOpen(true)}
              className="inline-flex items-center gap-1 rounded-full border border-[#A88340]/35 dark:border-[#D4AF63]/35 bg-[#FEFCF7] dark:bg-[#141C2E]/90 px-2.5 sm:px-3 py-1.5 text-xs font-medium text-[#7B6648] dark:text-[#DFD0B5] hover:text-[#5B4A32] dark:hover:text-[#F4EAD6] hover:bg-[#F2E9D8] dark:hover:bg-[#1D2840] transition cursor-pointer"
              title="স্বাগত পর্দা পুনরায় দেখুন"
              aria-label="স্বাগত পর্দা পুনরায় দেখুন"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#8C6A2E] dark:text-[#E6C278]" />
              <span className="hidden sm:inline">স্বাগতম</span>
            </button>
            <button
              type="button"
              onClick={() => setPasswordOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#A88340]/45 dark:border-[#D4AF63]/45 bg-[#FEFCF7] dark:bg-[#141C2E]/90 px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#5B4A32] dark:text-[#F3DFB4] hover:bg-[#F2E9D8] dark:hover:bg-[#1D2840] transition shadow-xs cursor-pointer"
            >
              <Edit3 className="h-3.5 w-3.5 text-[#8C6A2E] dark:text-[#E6C278]" />
              <span>তথ্য সম্পাদনা</span>
            </button>
          </div>
        </div>

        {/* Mobile Quick Nav */}
        <nav className="flex md:hidden items-center justify-center gap-4 border-t border-[#A88340]/15 dark:border-[#D4AF63]/15 px-4 py-2 text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5]">
          <a href="#couple" className="hover:text-[#8C6A2E] dark:hover:text-[#E6C278] transition">
            বর ও কনে
          </a>
          <span className="text-[#A88340]/60 dark:text-[#D4AF63]/60">◆</span>
          <a href="#ceremonies" className="hover:text-[#8C6A2E] dark:hover:text-[#E6C278] transition">
            অনুষ্ঠানসূচি
          </a>
          <span className="text-[#A88340]/60 dark:text-[#D4AF63]/60">◆</span>
          <a href="#venue" className="hover:text-[#8C6A2E] dark:hover:text-[#E6C278] transition">
            ঠিকানা ও যাতায়াত
          </a>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Card */}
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
                  className="font-arabic text-xl sm:text-2xl font-bold text-[#8C6A2E] dark:text-[#E6C278] leading-[1.75]"
                >
                  {wedding.arabicBismillah}
                </p>

                <p className="mt-1 font-display text-xs sm:text-sm tracking-wide text-[#7B6648] dark:text-[#C5B495]">
                  {wedding.quranicVerse}
                </p>

                <p className="mt-2.5 font-script text-3xl sm:text-5xl text-[#8C6A2E] dark:text-[#E6C278] leading-snug">
                  শুভ বিবাহের সাদর আমন্ত্রণ
                </p>

                {/* Couple + Masjid Dome Artwork */}
                <div className="my-3 flex justify-center">
                  <div className="rounded-t-full rounded-b-2xl border border-[#A88340]/35 dark:border-[#D4AF63]/55 p-1 bg-[#FCF8EF] dark:bg-[#1C2742]/90 shadow-xs dark:shadow-[0_0_26px_-6px_rgba(212,175,99,0.28)]">
                    <div className="w-40 h-44 sm:w-48 sm:h-52 overflow-hidden rounded-t-full rounded-b-xl border border-[#A88340]/35 bg-[#F9F4EA]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/nikah-couple.jpg"
                        alt={`${wedding.groom.firstName} ও ${wedding.bride.firstName} নিকাহ চিত্র`}
                        className="h-full w-full object-cover object-center mix-blend-multiply scale-[1.14]"
                      />
                    </div>
                  </div>
                </div>

                {/* Couple Names Headline */}
                <h1 className="font-script text-[2.2rem] sm:text-5xl text-[#8C6A2E] dark:text-[#E6C278] leading-snug break-words px-2">
                  <span>{wedding.groom.fullName}</span>{" "}
                  <span className="block sm:inline font-display text-lg sm:text-2xl font-semibold text-[#A88340] dark:text-[#D4AF63] mx-1.5 my-1 sm:my-0">
                    শুভ পরিণয়
                  </span>{" "}
                  <span>{wedding.bride.fullName}</span>
                </h1>

                <HeartSwirlDivider className="mt-1 mb-2.5" />

                <p className="text-xs sm:text-sm text-[#6E5A3E] dark:text-[#D5C5A7] max-w-xl mx-auto leading-relaxed">
                  {wedding.tagline}
                </p>

                <OrnamentDivider variant="heart" className="my-4" />

                {/* 3-Column Marriage / Venue / Protibhoj Summary Block */}
                <div className="mx-auto max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 items-start text-center">
                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#A88340]/45 dark:border-[#D4AF63]/45 bg-[#FEFBF5] dark:bg-[#172138] text-[#8C6A2E] dark:text-[#E6C278]">
                      <Calendar className="h-3.5 w-3.5" />
                    </div>
                    <span className="mt-1.5 text-xs font-semibold text-[#5B4A32] dark:text-[#DFD0B5]">
                      শুভ বিবাহের দিন
                    </span>
                    <span className="mt-0.5 text-xs sm:text-sm font-medium text-[#4A3B28] dark:text-[#F4EAD6]">
                      {wedding.weddingDateDisplay}
                    </span>
                    <span className="text-[11px] text-[#7B6648] dark:text-[#C5B495]">
                      ০৪ পৌষ ১৪৩৩ (বঙ্গাব্দ)
                    </span>
                  </div>

                  <div className="flex flex-col items-center sm:border-x sm:border-[#A88340]/25 dark:sm:border-[#D4AF63]/25 sm:px-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#A88340]/45 dark:border-[#D4AF63]/45 bg-[#FEFBF5] dark:bg-[#172138] text-[#8C6A2E] dark:text-[#E6C278]">
                      <MapPin className="h-3.5 w-3.5" />
                    </div>
                    <span className="mt-1.5 text-xs font-semibold text-[#5B4A32] dark:text-[#DFD0B5]">
                      বরের বাসভবন
                    </span>
                    <span className="mt-0.5 text-xs sm:text-sm font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
                      {wedding.venueName}
                    </span>
                    <span className="text-[11px] text-[#7B6648] dark:text-[#C5B495]">
                      ডাকঘর: {wedding.groom.postOffice}, থানা: {wedding.groom.policeStation}
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#A88340]/45 dark:border-[#D4AF63]/45 bg-[#FEFBF5] dark:bg-[#172138] text-[#8C6A2E] dark:text-[#E6C278]">
                      <Heart className="h-3.5 w-3.5" />
                    </div>
                    <span className="mt-1.5 text-xs font-semibold text-[#5B4A32] dark:text-[#DFD0B5]">
                      প্রীতিভোজ / বৌভাত
                    </span>
                    <span className="mt-0.5 text-xs sm:text-sm font-medium text-[#4A3B28] dark:text-[#F4EAD6]">
                      {boubhatEvent ? boubhatEvent.date : "সোমবার, ২১শে ডিসেম্বর ২০২৬"}
                    </span>
                    <span className="text-[11px] text-[#7B6648] dark:text-[#C5B495]">
                      {boubhatEvent ? boubhatEvent.banglaDate : "০৫ পৌষ ১৪৩৩ (বঙ্গাব্দ)"}
                    </span>
                  </div>
                </div>

                <OrnamentDivider variant="diamond" className="my-4" />

                <p className="text-xs sm:text-sm font-semibold text-[#5B4A32] dark:text-[#DFD0B5]">
                  আপনাদের দোয়া ও সানুগ্রহ উপস্থিতিই আমাদের পরম পাওনা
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
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
                দ্বীনের বন্ধনে দুটি পরিবারের মিলন
              </span>
              <h2 className="mt-2 font-script text-4xl sm:text-6xl text-[#8C6A2E] dark:text-[#E6C278]">
                বর ও কনে পরিচিতি
              </h2>
              <HeartSwirlDivider className="mt-1" />
            </div>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Groom Card */}
              <article className="royal-card relative rounded-2xl p-7 sm:p-10 text-center overflow-hidden">
                <BotanicalCorner position="top-left" />
                <BotanicalCorner position="bottom-right" />
                <div className="relative z-10">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#A88340]/55 dark:border-[#D4AF63]/55 bg-[#FEFBF5] dark:bg-[#172138] font-script text-4xl text-[#8C6A2E] dark:text-[#E6C278] shadow-xs">
                    {wedding.groom.monogram}
                  </div>
                  <p className="mt-4 text-xs font-semibold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
                    পাত্র (বর)
                  </p>
                  <h3 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
                    {wedding.groom.fullName}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#7B6648] dark:text-[#C5B495]">
                    যত্নে: {wedding.groom.careOf}
                  </p>

                  <OrnamentDivider variant="heart" className="my-5" />

                  <dl className="mx-auto max-w-xs space-y-1.5 text-sm text-[#5B4A32] dark:text-[#DFD0B5] text-left bg-[#FEFBF5]/85 dark:bg-[#172138]/85 rounded-xl border border-[#A88340]/25 dark:border-[#D4AF63]/25 p-4">
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E] dark:text-[#E6C278]">গ্রাম:</dt>
                      <dd className="text-right">{wedding.groom.village}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E] dark:text-[#E6C278]">ডাকঘর:</dt>
                      <dd className="text-right">{wedding.groom.postOffice}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E] dark:text-[#E6C278]">থানা:</dt>
                      <dd className="text-right">{wedding.groom.policeStation}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E] dark:text-[#E6C278]">জেলা:</dt>
                      <dd className="text-right">{wedding.groom.district}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E] dark:text-[#E6C278]">পিন:</dt>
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
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#A88340]/55 dark:border-[#D4AF63]/55 bg-[#FEFBF5] dark:bg-[#172138] font-script text-4xl text-[#8C6A2E] dark:text-[#E6C278] shadow-xs">
                    {wedding.bride.monogram}
                  </div>
                  <p className="mt-4 text-xs font-semibold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
                    পাত্রী (কনে)
                  </p>
                  <h3 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
                    {wedding.bride.fullName}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#7B6648] dark:text-[#C5B495]">
                    যত্নে: {wedding.bride.careOf}
                  </p>

                  <OrnamentDivider variant="heart" className="my-5" />

                  <dl className="mx-auto max-w-xs space-y-1.5 text-sm text-[#5B4A32] dark:text-[#DFD0B5] text-left bg-[#FEFBF5]/85 dark:bg-[#172138]/85 rounded-xl border border-[#A88340]/25 dark:border-[#D4AF63]/25 p-4">
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E] dark:text-[#E6C278]">গ্রাম:</dt>
                      <dd className="text-right">{wedding.bride.village}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E] dark:text-[#E6C278]">ডাকঘর:</dt>
                      <dd className="text-right">{wedding.bride.postOffice}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E] dark:text-[#E6C278]">থানা:</dt>
                      <dd className="text-right">{wedding.bride.policeStation}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E] dark:text-[#E6C278]">জেলা:</dt>
                      <dd className="text-right">{wedding.bride.district}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#8C6A2E] dark:text-[#E6C278]">পিন:</dt>
                      <dd className="text-right font-medium">{wedding.bride.pin}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            </div>

            {/* Quranic Verse / Dua Banner */}
            <div className="mt-8 royal-card rounded-2xl px-6 py-8 sm:px-12 text-center border border-[#A88340]/45 dark:border-[#D4AF63]/35">
              <Heart className="h-5 w-5 text-[#8C6A2E] dark:text-[#E6C278] mx-auto mb-3" />
              <p className="font-display text-lg sm:text-2xl leading-relaxed text-[#4A3B28] dark:text-[#F4EAD6] max-w-3xl mx-auto">
                {wedding.coupleStory}
              </p>
              <p className="mt-3 text-xs sm:text-sm text-[#7B6648] dark:text-[#C5B495]">
                {wedding.blessingLine}
              </p>
            </div>
          </div>
        </section>

        {/* 3 Ceremonies Section */}
        <section id="ceremonies" className="px-4 sm:px-6 py-10 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
                ইনশাআল্লাহ • মাঙ্গলিক অনুষ্ঠানসূচি
              </span>
              <h2 className="mt-2 font-script text-4xl sm:text-6xl text-[#8C6A2E] dark:text-[#E6C278]">
                বিবাহের অনুষ্ঠানসমূহ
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
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/35 dark:border-[#D4AF63]/35 bg-[#FEFBF5] dark:bg-[#172138] px-3 py-1 text-xs font-semibold text-[#8C6A2E] dark:text-[#E6C278]">
                        <Sparkles className="h-3.5 w-3.5 text-[#A88340] dark:text-[#E6C278]" />
                        দিন {toBengaliDigits(String(index + 1).padStart(2, "0"))}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
                      {ev.title}
                    </h3>
                    <p className="text-sm text-[#7B6648] dark:text-[#C5B495] mt-0.5">{ev.subtitle}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#A88340]/25 dark:border-[#D4AF63]/25 space-y-2 text-sm text-[#5B4A32] dark:text-[#DFD0B5]">
                    <div className="flex items-start gap-2.5">
                      <Calendar className="h-4 w-4 text-[#8C6A2E] dark:text-[#E6C278] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">{ev.date}</p>
                        <p className="text-xs text-[#8C6A2E] dark:text-[#E6C278] font-medium">
                          {ev.banglaDate}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-[#8C6A2E] dark:text-[#E6C278] shrink-0" />
                      <span>{ev.time}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="h-4 w-4 text-[#8C6A2E] dark:text-[#E6C278] shrink-0 mt-0.5" />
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
                <span className="text-xs font-semibold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
                  বরের বাসভবন ও যাতায়াতের নির্দেশিকা
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
                  {wedding.venueName}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#5B4A32] dark:text-[#DFD0B5] leading-relaxed">
                  {wedding.venueAddress}
                </p>

                <div className="mt-5 rounded-xl border border-[#A88340]/30 dark:border-[#D4AF63]/30 bg-[#FEFBF5]/90 dark:bg-[#172138]/90 p-4 space-y-2.5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
                    <Navigation className="h-3.5 w-3.5" />
                    যাতায়াতের পথনির্দেশ (টোটোযোগে ১২ মিনিট)
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#4A3B28] dark:text-[#F4EAD6]">
                    {wedding.directions.map((dir) => (
                      <li key={dir} className="flex items-start gap-2">
                        <span className="text-[#8C6A2E] dark:text-[#E6C278] font-bold">•</span>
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
                  className="inline-flex items-center gap-2 rounded-full border border-[#8C6A2E]/45 dark:border-[#D4AF63]/45 bg-[#FEFBF5] dark:bg-[#172138] px-5 py-2.5 text-sm font-medium text-[#5B4A32] dark:text-[#F3DFB4] hover:bg-[#8C6A2E] dark:hover:bg-[#C79F4F] hover:text-[#FEFBF5] dark:hover:text-[#0B101D] transition"
                >
                  <MapPin className="h-4 w-4" />
                  গুগল ম্যাপে অবস্থান দেখুন
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 royal-card rounded-2xl p-7 sm:p-8">
              <span className="text-xs font-semibold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
                আন্তরিক শ্রদ্ধা ও দোয়া কামনায়
              </span>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
                আমন্ত্রণকারী পরিবারবর্গ
              </h3>
              <ul className="mt-4 space-y-4">
                {wedding.rsvpContacts.map((contact) => (
                  <li
                    key={contact.name}
                    className="flex flex-col gap-1 border-b border-[#A88340]/20 dark:border-[#D4AF63]/20 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <p className="flex items-center gap-2 text-sm font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
                      <Users className="h-4 w-4 text-[#8C6A2E] dark:text-[#E6C278] shrink-0" />
                      {contact.name}
                    </p>
                    <p className="text-xs text-[#7B6648] dark:text-[#C5B495] pl-6">
                      {contact.relation} • {contact.phone}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-[#8C6A2E]/35 dark:border-[#D4AF63]/35 bg-[#FEFBF5] dark:bg-[#172138]/90 p-4">
                <p className="text-xs font-semibold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
                  {wedding.helpLabel}
                </p>
                <a
                  href={telHref}
                  className="mt-1.5 inline-flex items-center gap-2 text-base font-semibold text-[#4A3B28] dark:text-[#F4EAD6] hover:text-[#8C6A2E] dark:hover:text-[#E6C278] transition"
                >
                  <Phone className="h-4 w-4 text-[#8C6A2E] dark:text-[#E6C278]" />
                  <span>{wedding.helpPhone}</span>
                </a>
                <p className="mt-0.5 text-[11px] text-[#7B6648] dark:text-[#C5B495]">
                  পথনির্দেশ, সময়সূচি বা যেকোনো সহায়তার জন্য কল করুন
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-[#A88340]/25 dark:border-[#D4AF63]/25 bg-[#FEFBF5]/85 dark:bg-[#172138]/85 p-4 text-xs text-[#5B4A32] dark:text-[#DFD0B5] leading-relaxed">
                <p className="font-semibold text-[#8C6A2E] dark:text-[#E6C278] mb-1">
                  প্রীতিভোজ / বৌভাতের তারিখ
                </p>
                <p>ইংরেজি: {boubhatEvent ? boubhatEvent.date : "সোমবার, ২১শে ডিসেম্বর ২০২৬"}</p>
                <p>বাংলা: {boubhatEvent ? boubhatEvent.banglaDate : "০৫ পৌষ ১৪৩৩ (বঙ্গাব্দ)"}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with CTA Button */}
      <footer className="mt-10 border-t border-[#A88340]/35 dark:border-[#D4AF63]/25 bg-gradient-to-b from-[#F2E9D8] to-[#E9DEC8] dark:from-[#0C1222] dark:to-[#070B14] text-[#4A3B28] dark:text-[#F4EAD6]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#A88340]/55 dark:border-[#D4AF63]/55 bg-[#FEFBF5] dark:bg-[#172138] px-1 font-display text-xs sm:text-sm font-semibold leading-none whitespace-nowrap text-[#8C6A2E] dark:text-[#E6C278] shadow-xs">
            {wedding.groom.monogram} ও {wedding.bride.monogram}
          </div>

          <h2 className="mt-4 font-script text-4xl sm:text-5xl text-[#8C6A2E] dark:text-[#E6C278]">
            ব্যক্তিগতকৃত নিকাহ আমন্ত্রণপত্র পাঠান
          </h2>
          <p className="mt-2 max-w-xl mx-auto text-sm sm:text-base text-[#5B4A32] dark:text-[#DFD0B5]">
            <span className="font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
              {wedding.groom.fullName} ও {wedding.bride.fullName}
            </span>
            -এর তথ্য ব্যবহার করে আপনার অতিথিদের জন্য স্বতন্ত্র আমন্ত্রণপত্র (PDF) তৈরি করুন, প্রিভিউ দেখুন এবং সরাসরি হোয়াটসঅ্যাপে পাঠান।
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/invite"
              className="group w-full sm:w-auto justify-center inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#9E7B3B] via-[#8C6A2E] to-[#745621] dark:from-[#C79F4F] dark:via-[#A98237] dark:to-[#866323] px-6 sm:px-8 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-[#FEFBF5] dark:text-[#0B101D] shadow-lg hover:brightness-110 active:scale-[0.99] transition"
            >
              <FileText className="h-5 w-5 shrink-0" />
              <span>অতিথির আমন্ত্রণপত্র তৈরি করুন (PDF ও WhatsApp)</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 pt-6 border-t border-[#A88340]/25 dark:border-[#D4AF63]/20 flex flex-col items-center justify-center gap-2.5 text-xs text-[#6E5A3E] dark:text-[#B8A787]">
            <span>
              {wedding.groom.fullName} ও {wedding.bride.fullName} • {wedding.weddingDateDisplay}
            </span>
            <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-[#5B4A32] dark:text-[#DFD0B5]">
              <span>ভালোবাসার সাথে তৈরি করেছেন</span>
              <a
                href="https://in.linkedin.com/in/alijan786"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#8C6A2E] dark:text-[#E6C278] hover:underline underline-offset-4 transition"
              >
                শেখ আলিজান
              </a>
              <Heart
                className="h-3.5 w-3.5 text-[#8C6A2E] dark:text-[#E6C278] fill-[#8C6A2E] dark:fill-[#E6C278]"
                aria-label="ভালোবাসা"
              />
            </p>
          </div>
        </div>
      </footer>

      <PasswordModal
        isOpen={passwordOpen}
        title="হোস্ট পাসওয়ার্ড প্রয়োজন"
        description="বিবাহের তথ্য সম্পাদনা করতে অনুগ্রহ করে হোস্ট পাসওয়ার্ড লিখুন।"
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
