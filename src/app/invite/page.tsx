"use client";

import React, { Suspense, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Heart,
  MessageCircle,
  Send,
  Share2,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { useWeddingDetails } from "@/context/WeddingContext";
import {
  generateInvitationPdf,
  GeneratedPdfResult,
  GuestInviteInput,
} from "@/lib/generateInvitationPdf";
import { InvitationPreviewCard } from "@/components/InvitationPreviewCard";
import { PasswordGateScreen } from "@/components/PasswordPrompt";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MusicToggle } from "@/components/MusicToggle";
import { toAsciiDigits, toBengaliDigits } from "@/lib/bengaliNumbers";

const SALUTATIONS = ["জনাব / মুহতারামা", "জনাব ও বেগম", "ভাই / আপা", "হাজী / আলহাজ্ব", "প্রিয়", ""];
const QUICK_SUFFIXES = ["ও পরিবার", "সাহেব", "ও প্রিয়জন"];

function subscribeMobileQuery(callback: () => void) {
  const mql = window.matchMedia("(max-width: 767px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getIsMobileSnapshot() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function useIsMobile() {
  return useSyncExternalStore(subscribeMobileQuery, getIsMobileSnapshot, () => false);
}

function InviteGeneratorInner() {
  const { wedding } = useWeddingDetails();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialGuestParam = searchParams.get("guest") ?? "";
  const isMobile = useIsMobile();
  const [unlocked, setUnlocked] = useState(false);

  const [salutation, setSalutation] = useState("জনাব / মুহতারামা");
  const [guestName, setGuestName] = useState(initialGuestParam || "ইমরান কুরেশি ও পরিবার");
  const [guestCity, setGuestCity] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [personalNote, setPersonalNote] = useState("");
  const [selectedEventIds, setSelectedEventIds] = useState<string[]>(() =>
    wedding.events.map((e) => e.id)
  );
  const [previewOverride, setPreviewOverride] = useState<"pdf" | "card" | null>(null);

  const [pdfResult, setPdfResult] = useState<GeneratedPdfResult | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const previewMode = previewOverride ?? (isMobile ? "card" : "pdf");

  const effectiveSelectedEventIds = useMemo(() => {
    const valid = selectedEventIds.filter((id) => wedding.events.some((e) => e.id === id));
    return valid.length > 0 ? valid : wedding.events.map((e) => e.id);
  }, [selectedEventIds, wedding.events]);

  const guestInput: GuestInviteInput = useMemo(
    () => ({
      salutation,
      guestName,
      guestCity,
      personalNote: personalNote || wedding.defaultInviteNote,
      selectedEventIds: effectiveSelectedEventIds,
    }),
    [salutation, guestName, guestCity, personalNote, wedding.defaultInviteNote, effectiveSelectedEventIds]
  );

  // Generate PDF asynchronously (renders Arabic Bismillah + crisp Bengali canvas + Nikah illustration)
  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      generateInvitationPdf(wedding, guestInput).then((result) => {
        if (active) {
          setPdfResult(result);
        }
      });
    }, 120);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [wedding, guestInput]);

  const pdfUrl = useMemo(() => {
    if (typeof window === "undefined" || !pdfResult) return null;
    return URL.createObjectURL(pdfResult.blob);
  }, [pdfResult]);

  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  const canShareFiles = useMemo(() => {
    if (!pdfResult || typeof navigator === "undefined" || typeof navigator.canShare !== "function") {
      return false;
    }
    try {
      const testFile = new File([pdfResult.blob], pdfResult.fileName, {
        type: "application/pdf",
      });
      return navigator.canShare({ files: [testFile] });
    } catch {
      return false;
    }
  }, [pdfResult]);

  const toggleEvent = (eventId: string) => {
    setSelectedEventIds((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  };

  const appendSuffix = (suffix: string) => {
    const trimmed = guestName.trim();
    if (!trimmed) {
      setGuestName(`সম্মানিত অতিথি ${suffix}`);
      return;
    }
    if (!trimmed.toLowerCase().includes(suffix.toLowerCase())) {
      setGuestName(`${trimmed} ${suffix}`);
    }
  };

  const addressedGuest = useMemo(() => {
    const raw = guestName.trim() || "সম্মানিত অতিথি ও পরিবার";
    return salutation.trim() ? `${salutation.trim()} ${raw}` : raw;
  }, [salutation, guestName]);

  const buildWhatsAppMessage = () => {
    const chosenEvents =
      effectiveSelectedEventIds.length > 0
        ? wedding.events.filter((e) => effectiveSelectedEventIds.includes(e.id))
        : wedding.events;

    const eventsText = chosenEvents
      .map((ev) => `• *${ev.title}* — ${ev.date} (${ev.banglaDate}) • ${ev.time}`)
      .join("\n");

    const directionsText = wedding.directions.map((d) => `• ${d}`).join("\n");
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const note = personalNote.trim() || wedding.defaultInviteNote;

    return [
      `*${wedding.sacredHeader}*`,
      `_${wedding.quranicVerse}_`,
      ``,
      `আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহ`,
      `শ্রদ্ধেয় *${addressedGuest}*,`,
      ``,
      `${wedding.tagline}`,
      `*${wedding.groom.fullName}* (যত্নে: ${wedding.groom.careOf})`,
      `ও`,
      `*${wedding.bride.fullName}* (যত্নে: ${wedding.bride.careOf})`,
      ``,
      `*অনুষ্ঠানসূচি:*`,
      eventsText,
      ``,
      `📍 *বরের বাসভবন:* ${wedding.venueAddress}`,
      `🗺️ *গুগল ম্যাপ:* ${wedding.mapUrl}`,
      `📞 *${wedding.helpLabel}:* ${wedding.helpPhone}`,
      `*যাতায়াতের পথনির্দেশ:*`,
      directionsText,
      ``,
      `_${note}_`,
      origin ? `\n🌐 সম্পূর্ণ আমন্ত্রণপত্র দেখুন: ${origin}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const triggerPdfDownload = () => {
    if (!pdfUrl || !pdfResult) return;
    const anchor = document.createElement("a");
    anchor.href = pdfUrl;
    anchor.download = pdfResult.fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const handleNativeSharePdf = async () => {
    if (!pdfResult) return;
    const file = new File([pdfResult.blob], pdfResult.fileName, {
      type: "application/pdf",
    });

    try {
      await navigator.share({
        title: `${wedding.groom.firstName} ও ${wedding.bride.firstName} — শুভ বিবাহের আমন্ত্রণপত্র`,
        text: buildWhatsAppMessage(),
        files: [file],
      });
      setStatusMessage("আপনার ডিভাইসের শেয়ার মেনুর মাধ্যমে নিকাহ আমন্ত্রণপত্র PDF পাঠানো হয়েছে।");
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
      setStatusMessage("ডিভাইস থেকে সরাসরি ফাইল শেয়ার সম্ভব হয়নি — নিচের হোয়াটসঅ্যাপে পাঠান বোতাম ব্যবহার করুন।");
    }
  };

  const handleShareWhatsApp = async () => {
    if (!pdfResult) return;
    const cleanedDigits = toAsciiDigits(whatsappNumber).replace(/[^\d]/g, "");
    const message = buildWhatsAppMessage();

    if (!cleanedDigits && canShareFiles) {
      const file = new File([pdfResult.blob], pdfResult.fileName, {
        type: "application/pdf",
      });
      try {
        await navigator.share({
          title: `${addressedGuest}-এর জন্য শুভ বিবাহের আমন্ত্রণপত্র`,
          text: message,
          files: [file],
        });
        setStatusMessage("নিকাহ আমন্ত্রণপত্র PDF সফলভাবে শেয়ার হয়েছে!");
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    triggerPdfDownload();
    const encoded = encodeURIComponent(message);
    const waUrl = cleanedDigits
      ? `https://wa.me/${cleanedDigits}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");
    setStatusMessage(
      `"${pdfResult.fileName}" ডাউনলোড হয়েছে এবং হোয়াটসঅ্যাপ খোলা হয়েছে। অনুগ্রহ করে চ্যাটে ডাউনলোড করা PDF সংযুক্ত করে পাঠান!`
    );
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusMessage("স্বয়ংক্রিয়ভাবে কপি করা যায়নি — অনুগ্রহ করে ম্যানুয়ালি কপি করুন।");
    }
  };

  if (!unlocked) {
    return (
      <PasswordGateScreen
        title="হোস্ট অ্যাক্সেস প্রয়োজন"
        description="অতিথিদের জন্য ব্যক্তিগতকৃত PDF আমন্ত্রণপত্র তৈরি ও হোয়াটসঅ্যাপে পাঠাতে পাসওয়ার্ড লিখুন।"
        onSuccess={() => setUnlocked(true)}
        onBack={() => router.push("/")}
      />
    );
  }

  const inputClass =
    "w-full rounded-xl border border-[#A88340]/45 dark:border-[#D4AF63]/40 bg-white dark:bg-[#0D1424] px-4 py-2.5 text-base sm:text-sm text-[#4A3B28] dark:text-[#F4EAD6] placeholder:text-[#A4937A] dark:placeholder:text-[#7D715E] focus:border-[#8C6A2E] dark:focus:border-[#E6C278] focus:outline-none focus:ring-2 focus:ring-[#8C6A2E]/15 dark:focus:ring-[#E6C278]/20";

  return (
    <div className="min-h-screen flex flex-col pb-20 lg:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#A88340]/25 dark:border-[#D4AF63]/25 bg-[#F9F4EA]/95 dark:bg-[#0B1120]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#A88340]/45 dark:border-[#D4AF63]/45 bg-[#FEFBF5] dark:bg-[#172138] px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#5B4A32] dark:text-[#F3DFB4] hover:bg-[#F2E9D8] dark:hover:bg-[#1F2C4A] transition shrink-0"
          >
            <ArrowLeft className="h-4 w-4 text-[#8C6A2E] dark:text-[#E6C278]" />
            <span>ফিরে যান</span>
            <span className="hidden sm:inline">মূল পাতায়</span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <MusicToggle />
            <ThemeToggle />
            <a
              href="#preview-section"
              className="lg:hidden inline-flex items-center gap-1.5 rounded-full bg-[#8C6A2E] dark:bg-[#C79F4F] px-3.5 py-1.5 text-xs font-semibold text-[#FEFBF5] dark:text-[#0B101D] shadow-xs"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>প্রিভিউ ও শেয়ার</span>
            </a>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-[#5B4A32] dark:text-[#DFD0B5] min-w-0">
            <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#A88340]/50 dark:border-[#D4AF63]/50 bg-[#FEFBF5] dark:bg-[#172138] px-1 font-display text-[10px] font-semibold leading-none whitespace-nowrap text-[#8C6A2E] dark:text-[#E6C278]">
              {wedding.groom.monogram} ও {wedding.bride.monogram}
            </span>
            <span className="font-script text-2xl text-[#8C6A2E] dark:text-[#E6C278] truncate pt-0.5">
              {wedding.groom.firstName} ও {wedding.bride.firstName}
            </span>
            <span className="hidden md:inline text-[#A88340] dark:text-[#D4AF63]">•</span>
            <span className="hidden md:inline shrink-0">{wedding.weddingDateDisplay}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-7xl px-3.5 sm:px-6 py-6 sm:py-10">
        {/* Page Heading */}
        <div className="mb-6 sm:mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/35 dark:border-[#D4AF63]/35 bg-[#FEFBF5] dark:bg-[#172138] px-3 py-1 text-xs font-semibold text-[#8C6A2E] dark:text-[#E6C278]">
            <Sparkles className="h-3.5 w-3.5 text-[#A88340] dark:text-[#E6C278]" />
            ব্যক্তিগতকৃত নিকাহ আমন্ত্রণপত্র নির্মাতা
          </span>
          <h1 className="mt-2 font-script text-4xl sm:text-6xl text-[#8C6A2E] dark:text-[#E6C278] leading-tight">
            অতিথিদের জন্য স্বতন্ত্র PDF তৈরি করুন
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5B4A32] dark:text-[#DFD0B5] max-w-2xl">
            <strong className="text-[#4A3B28] dark:text-[#F4EAD6]">
              {wedding.groom.firstName} ও {wedding.bride.firstName}
            </strong>
            -এর নিকাহ ও বৌভাতের তথ্য অনুযায়ী নিচে অতিথির নাম লিখুন — সাথে সাথে লাইভ প্রিভিউ আপডেট হবে এবং হোয়াটসঅ্যাপে পাঠাতে পারবেন।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-start">
          {/* Left Column: Guest Input Form */}
          <section className="lg:col-span-5 royal-card rounded-2xl p-5 sm:p-7 space-y-5">
            <div className="flex items-center gap-2.5 border-b border-[#A88340]/25 dark:border-[#D4AF63]/25 pb-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8C6A2E] dark:bg-[#C79F4F] text-[#FEFBF5] dark:text-[#0B101D]">
                <UserPlus className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">
                  অতিথির তথ্য
                </h2>
                <p className="text-xs text-[#7B6648] dark:text-[#C5B495]">
                  এই আমন্ত্রণপত্রটি কার উদ্দেশ্যে পাঠানো হবে?
                </p>
              </div>
            </div>

            {/* Salutation */}
            <div>
              <label className="block text-xs font-semibold text-[#5B4A32] dark:text-[#DFD0B5] mb-2">
                সম্মোধন / উপাধি
              </label>
              <div className="flex flex-wrap gap-2">
                {SALUTATIONS.map((prefix) => {
                  const active = salutation === prefix;
                  return (
                    <button
                      key={prefix || "none"}
                      type="button"
                      onClick={() => setSalutation(prefix)}
                      className={`rounded-full px-3.5 py-2 sm:py-1.5 text-xs font-medium border transition cursor-pointer ${
                        active
                          ? "border-[#8C6A2E] dark:border-[#E6C278] bg-[#8C6A2E] dark:bg-[#C79F4F] text-[#FEFBF5] dark:text-[#0B101D] shadow-xs"
                          : "border-[#A88340]/40 dark:border-[#D4AF63]/35 bg-white dark:bg-[#141D33] text-[#5B4A32] dark:text-[#DFD0B5] hover:bg-[#F2E9D8] dark:hover:bg-[#1D2840]"
                      }`}
                    >
                      {prefix || "কোনোটিই নয়"}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest Name */}
            <div>
              <label
                htmlFor="guest-name"
                className="block text-xs font-semibold text-[#5B4A32] dark:text-[#DFD0B5] mb-1.5"
              >
                অতিথি / পরিবারের নাম <span className="text-[#8C6A2E] dark:text-[#E6C278]">*</span>
              </label>
              <input
                id="guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="যেমন: ইমরান কুরেশি ও পরিবার"
                className={inputClass}
              />
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-[#7B6648] dark:text-[#C5B495]">দ্রুত যোগ করুন:</span>
                {QUICK_SUFFIXES.map((suffix) => (
                  <button
                    key={suffix}
                    type="button"
                    onClick={() => appendSuffix(suffix)}
                    className="rounded-md border border-[#A88340]/35 dark:border-[#D4AF63]/35 bg-[#FEFBF5] dark:bg-[#141D33] px-2.5 py-1 text-[11px] font-medium text-[#8C6A2E] dark:text-[#E6C278] hover:bg-[#F2E9D8] dark:hover:bg-[#1D2840] transition cursor-pointer"
                  >
                    + {suffix}
                  </button>
                ))}
              </div>
            </div>

            {/* Guest City / Location */}
            <div>
              <label
                htmlFor="guest-city"
                className="block text-xs font-semibold text-[#5B4A32] dark:text-[#DFD0B5] mb-1.5"
              >
                অতিথির শহর / ঠিকানা{" "}
                <span className="text-[#8E7A5B] dark:text-[#A89678] font-normal">(ঐচ্ছিক)</span>
              </label>
              <input
                id="guest-city"
                type="text"
                value={guestCity}
                onChange={(e) => setGuestCity(e.target.value)}
                placeholder="যেমন: বারাসাত / হাবড়া, উত্তর ২৪ পরগনা"
                className={inputClass}
              />
            </div>

            {/* Functions Invited To */}
            <div>
              <label className="block text-xs font-semibold text-[#5B4A32] dark:text-[#DFD0B5] mb-2">
                PDF-এ অন্তর্ভুক্ত অনুষ্ঠানসমূহ
              </label>
              <div className="space-y-2">
                {wedding.events.map((ev) => {
                  const checked = effectiveSelectedEventIds.includes(ev.id);
                  return (
                    <label
                      key={ev.id}
                      className={`flex items-start gap-3 rounded-xl border px-3.5 py-3 sm:py-2.5 cursor-pointer transition ${
                        checked
                          ? "border-[#8C6A2E]/45 dark:border-[#D4AF63]/45 bg-[#FEFBF5] dark:bg-[#172138]"
                          : "border-[#A88340]/25 dark:border-[#D4AF63]/20 bg-white/60 dark:bg-[#111829]/60 opacity-75"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleEvent(ev.id)}
                        className="mt-0.5 h-4 w-4 accent-[#8C6A2E] dark:accent-[#D4AF63] rounded shrink-0"
                      />
                      <div className="text-xs">
                        <p className="font-semibold text-[#4A3B28] dark:text-[#F4EAD6]">{ev.title}</p>
                        <p className="text-[#7B6648] dark:text-[#C5B495]">
                          {ev.date} • {ev.banglaDate}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Personal Note / Dua */}
            <div>
              <label
                htmlFor="personal-note"
                className="block text-xs font-semibold text-[#5B4A32] dark:text-[#DFD0B5] mb-1.5"
              >
                ব্যক্তিগত বার্তা / দোয়া{" "}
                <span className="text-[#8E7A5B] dark:text-[#A89678] font-normal">(ঐচ্ছিক)</span>
              </label>
              <textarea
                id="personal-note"
                rows={2}
                value={personalNote}
                onChange={(e) => setPersonalNote(e.target.value)}
                placeholder={wedding.defaultInviteNote}
                className={inputClass}
              />
            </div>

            {/* Guest WhatsApp Phone */}
            <div>
              <label
                htmlFor="whatsapp-phone"
                className="block text-xs font-semibold text-[#5B4A32] dark:text-[#DFD0B5] mb-1.5"
              >
                অতিথির হোয়াটসঅ্যাপ নম্বর{" "}
                <span className="text-[#8E7A5B] dark:text-[#A89678] font-normal">
                  (ঐচ্ছিক, কান্ট্রি কোড সহ)
                </span>
              </label>
              <input
                id="whatsapp-phone"
                type="tel"
                inputMode="tel"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="যেমন: +91 98765 43210 (খালি রাখলে নিজে কন্টাক্ট বাছুন)"
                className={inputClass}
              />
            </div>
          </section>

          {/* Right Column: Live PDF Preview & WhatsApp Share */}
          <section id="preview-section" className="lg:col-span-7 space-y-5 scroll-mt-20">
            {/* Share & Download Action Card */}
            <div className="royal-card rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#8C6A2E] dark:text-[#E6C278]">
                    পাঠানোর জন্য প্রস্তুত
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#4A3B28] dark:text-[#F4EAD6] break-words">
                    {addressedGuest}-এর জন্য আমন্ত্রণপত্র
                  </h2>
                  <p className="text-xs text-[#7B6648] dark:text-[#C5B495] mt-0.5 break-all">
                    {pdfResult
                      ? `${pdfResult.fileName} • ${toBengaliDigits(pdfResult.sizeKb)} কিলোবাইট PDF`
                      : "ব্যক্তিগতকৃত নিকাহ PDF প্রস্তুত করা হচ্ছে..."}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={!pdfResult}
                    onClick={handleShareWhatsApp}
                    className="w-full sm:w-auto justify-center inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] disabled:opacity-60 px-5 py-3 sm:py-2.5 min-h-[44px] text-sm font-semibold text-white shadow-md active:scale-[0.99] transition cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>হোয়াটসঅ্যাপে পাঠান</span>
                  </button>

                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={!pdfResult}
                      onClick={triggerPdfDownload}
                      className="justify-center inline-flex items-center gap-2 rounded-full bg-[#8C6A2E] dark:bg-[#C79F4F] hover:bg-[#725522] dark:hover:bg-[#D9B365] disabled:opacity-60 px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#FEFBF5] dark:text-[#0B101D] shadow-sm transition cursor-pointer"
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      <span>PDF ডাউনলোড</span>
                    </button>

                    {canShareFiles ? (
                      <button
                        type="button"
                        onClick={handleNativeSharePdf}
                        className="justify-center inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/50 dark:border-[#D4AF63]/45 bg-white dark:bg-[#172138] px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#5B4A32] dark:text-[#F3DFB4] hover:bg-[#F2E9D8] dark:hover:bg-[#1F2C4A] transition cursor-pointer"
                      >
                        <Share2 className="h-4 w-4 shrink-0 text-[#8C6A2E] dark:text-[#E6C278]" />
                        <span>PDF শেয়ার</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="justify-center inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/45 dark:border-[#D4AF63]/45 bg-white dark:bg-[#172138] px-3.5 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium text-[#5B4A32] dark:text-[#F3DFB4] hover:bg-[#F2E9D8] dark:hover:bg-[#1F2C4A] transition cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                            <span>কপি হয়েছে!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 text-[#8C6A2E] dark:text-[#E6C278]" />
                            <span>বার্তা কপি করুন</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {canShareFiles && (
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="justify-center inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/45 dark:border-[#D4AF63]/45 bg-white dark:bg-[#172138] px-3.5 py-2.5 min-h-[42px] text-xs font-medium text-[#5B4A32] dark:text-[#F3DFB4] hover:bg-[#F2E9D8] dark:hover:bg-[#1F2C4A] transition cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>কপি হয়েছে!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#8C6A2E] dark:text-[#E6C278]" />
                          <span>আমন্ত্রণ বার্তা কপি করুন</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {statusMessage && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-700/25 dark:border-emerald-500/35 bg-emerald-50 dark:bg-emerald-950/60 px-4 py-2.5 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
                  <Send className="h-4 w-4 mt-0.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                  <span>{statusMessage}</span>
                </div>
              )}
            </div>

            {/* Preview Switcher + Live PDF Container */}
            <div className="royal-card rounded-2xl overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#A88340]/25 dark:border-[#D4AF63]/25 bg-[#F2E9D8]/75 dark:bg-[#141D33]/85 px-3.5 sm:px-6 py-3">
                <div className="inline-flex rounded-full border border-[#A88340]/40 dark:border-[#D4AF63]/35 bg-white dark:bg-[#0D1424] p-1">
                  <button
                    type="button"
                    onClick={() => setPreviewOverride("pdf")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      previewMode === "pdf"
                        ? "bg-[#8C6A2E] dark:bg-[#C79F4F] text-[#FEFBF5] dark:text-[#0B101D]"
                        : "text-[#5B4A32] dark:text-[#DFD0B5] hover:text-[#8C6A2E] dark:hover:text-[#E6C278]"
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    লাইভ PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewOverride("card")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      previewMode === "card"
                        ? "bg-[#8C6A2E] dark:bg-[#C79F4F] text-[#FEFBF5] dark:text-[#0B101D]"
                        : "text-[#5B4A32] dark:text-[#DFD0B5] hover:text-[#8C6A2E] dark:hover:text-[#E6C278]"
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    কার্ড প্রিভিউ
                  </button>
                </div>

                {pdfUrl && (
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8C6A2E]/30 dark:border-[#D4AF63]/35 bg-white dark:bg-[#172138] px-3 py-1.5 text-xs font-medium text-[#8C6A2E] dark:text-[#E6C278] hover:bg-[#8C6A2E] dark:hover:bg-[#C79F4F] hover:text-[#FEFBF5] dark:hover:text-[#0B101D] transition"
                  >
                    <span>PDF খুলুন</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {previewMode === "pdf" ? (
                <div className="bg-[#EBE1CE] dark:bg-[#0D1322] p-2.5 sm:p-5">
                  {pdfUrl ? (
                    <div className="space-y-3">
                      <iframe
                        src={`${pdfUrl}#toolbar=0&navpanes=0`}
                        title={`${addressedGuest}-এর জন্য PDF প্রিভিউ`}
                        className="w-full h-[500px] sm:h-[740px] rounded-xl border border-[#A88340]/40 dark:border-[#D4AF63]/30 bg-white shadow-inner"
                      />
                      <p className="text-center text-xs text-[#6E5A3E] dark:text-[#C5B495] px-2">
                        যেসব মোবাইল ব্রাউজারে PDF সরাসরি দেখায় না, সেখানে{" "}
                        <button
                          type="button"
                          onClick={() => setPreviewOverride("card")}
                          className="font-semibold text-[#8C6A2E] dark:text-[#E6C278] underline"
                        >
                          কার্ড প্রিভিউ
                        </button>{" "}
                        অথবা &ldquo;PDF খুলুন&rdquo; বোতামে ট্যাপ করুন।
                      </p>
                    </div>
                  ) : (
                    <div className="flex h-[420px] items-center justify-center text-sm text-[#6E5A3E] dark:text-[#C5B495]">
                      নিকাহ PDF প্রিভিউ তৈরি হচ্ছে...
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-3 sm:p-6 bg-[#F9F4EA] dark:bg-[#0B1120] space-y-3">
                  <InvitationPreviewCard wedding={wedding} guest={guestInput} />
                  {isMobile && pdfUrl && (
                    <p className="text-center text-xs text-[#6E5A3E] dark:text-[#C5B495]">
                      এই মোবাইল প্রিভিউটি আপনার তৈরি A4 PDF-এর অনুরূপ। মূল নথি দেখতে উপরে{" "}
                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#8C6A2E] dark:text-[#E6C278] underline"
                      >
                        PDF খুলুন
                      </a>{" "}
                      বোতামে ট্যাপ করুন।
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-[#A88340]/25 dark:border-[#D4AF63]/20 bg-[#F2E9D8]/70 dark:bg-[#0A101E]/85 py-5 px-4 text-center">
        <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-[#5B4A32] dark:text-[#DFD0B5]">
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
      </footer>

      {/* Mobile Sticky Quick Action Bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 border-t border-[#A88340]/35 dark:border-[#D4AF63]/30 bg-[#F9F4EA]/95 dark:bg-[#0B1120]/95 backdrop-blur-md px-3.5 py-2.5 shadow-[0_-8px_24px_-12px_rgba(91,74,50,0.2)]">
        <div className="mx-auto max-w-lg flex items-center gap-2">
          <button
            type="button"
            disabled={!pdfResult}
            onClick={handleShareWhatsApp}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] disabled:opacity-60 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white shadow-sm active:scale-[0.99] transition"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>হোয়াটসঅ্যাপে পাঠান</span>
          </button>
          <button
            type="button"
            disabled={!pdfResult}
            onClick={triggerPdfDownload}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#8C6A2E] dark:bg-[#C79F4F] disabled:opacity-60 px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#FEFBF5] dark:text-[#0B101D] shadow-sm transition"
            aria-label="PDF ডাউনলোড করুন"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function InvitePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-[#8C6A2E] dark:text-[#E6C278]">
          ব্যক্তিগতকৃত নিকাহ আমন্ত্রণপত্র নির্মাতা লোড হচ্ছে...
        </div>
      }
    >
      <InviteGeneratorInner />
    </Suspense>
  );
}
