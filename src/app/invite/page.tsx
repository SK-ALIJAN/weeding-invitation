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

const SALUTATIONS = ["Janab / Mohtarma", "Mr. & Mrs.", "Bhai / Apa", "Haji / Al-Haj", "Dear", ""];
const QUICK_SUFFIXES = ["& Family", "Sahib", "& Loved Ones"];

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

  const [salutation, setSalutation] = useState("Janab / Mohtarma");
  const [guestName, setGuestName] = useState(initialGuestParam || "Imran Qureshi & Family");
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

  // Generate PDF asynchronously (renders Arabic Bismillah + Nikah illustration)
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
      setGuestName(`Guest ${suffix}`);
      return;
    }
    if (!trimmed.toLowerCase().includes(suffix.toLowerCase())) {
      setGuestName(`${trimmed} ${suffix}`);
    }
  };

  const addressedGuest = useMemo(() => {
    const raw = guestName.trim() || "Valued Guest & Family";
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
      `Assalamu Alaikum Warahmatullahi Wabarakatuh`,
      `Dear *${addressedGuest}*,`,
      ``,
      `${wedding.tagline}`,
      `*${wedding.groom.fullName}* (C/o. ${wedding.groom.careOf})`,
      `&`,
      `*${wedding.bride.fullName}* (C/o. ${wedding.bride.careOf})`,
      ``,
      `*Ceremonies:*`,
      eventsText,
      ``,
      `📍 *Groom's Residence:* ${wedding.venueAddress}`,
      `🗺️ *Google Maps:* ${wedding.mapUrl}`,
      `📞 *${wedding.helpLabel}:* ${wedding.helpPhone}`,
      `*How to Reach:*`,
      directionsText,
      ``,
      `_${note}_`,
      origin ? `\n🌐 View full invitation: ${origin}` : "",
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
        title: `${wedding.groom.firstName} weds ${wedding.bride.firstName} — Nikah Invitation`,
        text: buildWhatsAppMessage(),
        files: [file],
      });
      setStatusMessage("Shared Nikah invitation PDF via your device share sheet.");
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
      setStatusMessage("Device file sharing was unavailable — use Share on WhatsApp below.");
    }
  };

  const handleShareWhatsApp = async () => {
    if (!pdfResult) return;
    const cleanedDigits = whatsappNumber.replace(/[^\d]/g, "");
    const message = buildWhatsAppMessage();

    if (!cleanedDigits && canShareFiles) {
      const file = new File([pdfResult.blob], pdfResult.fileName, {
        type: "application/pdf",
      });
      try {
        await navigator.share({
          title: `Nikah Invitation for ${addressedGuest}`,
          text: message,
          files: [file],
        });
        setStatusMessage("Nikah invitation PDF shared successfully!");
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
      `Downloaded "${pdfResult.fileName}" and opened WhatsApp. Attach the downloaded PDF in the chat to send it!`
    );
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusMessage("Could not copy automatically — please copy from WhatsApp preview.");
    }
  };

  if (!unlocked) {
    return (
      <PasswordGateScreen
        title="Host Access Required"
        description="Enter the password to create personalized guest PDF invitations and share on WhatsApp."
        onSuccess={() => setUnlocked(true)}
        onBack={() => router.push("/")}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col pb-20 lg:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#A88340]/25 bg-[#F9F4EA]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#A88340]/45 bg-[#FEFBF5] px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#5B4A32] hover:bg-[#F2E9D8] transition shrink-0"
          >
            <ArrowLeft className="h-4 w-4 text-[#8C6A2E]" />
            <span>Back</span>
            <span className="hidden sm:inline">to Nikah Page</span>
          </Link>

          <a
            href="#preview-section"
            className="lg:hidden inline-flex items-center gap-1.5 rounded-full bg-[#8C6A2E] px-3.5 py-1.5 text-xs font-semibold text-[#FEFBF5] shadow-xs"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Preview &amp; Share</span>
          </a>

          <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-[#5B4A32] min-w-0">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#A88340]/50 bg-[#FEFBF5] font-display text-xs font-semibold text-[#8C6A2E]">
              {wedding.groom.monogram}&amp;{wedding.bride.monogram}
            </span>
            <span className="font-script text-2xl text-[#8C6A2E] truncate pt-0.5">
              {wedding.groom.firstName} weds {wedding.bride.firstName}
            </span>
            <span className="hidden md:inline text-[#A88340]">•</span>
            <span className="hidden md:inline shrink-0">{wedding.weddingDateDisplay}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-7xl px-3.5 sm:px-6 py-6 sm:py-10">
        {/* Page Heading */}
        <div className="mb-6 sm:mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/35 bg-[#FEFBF5] px-3 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6A2E]">
            <Sparkles className="h-3.5 w-3.5 text-[#A88340]" />
            Personalized Nikah Invitation Builder
          </span>
          <h1 className="mt-2 font-script text-4xl sm:text-6xl text-[#8C6A2E] leading-tight">
            Invite Your Guests with a Custom PDF
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#5B4A32] max-w-2xl">
            Using the Nikah &amp; Walima details of{" "}
            <strong className="text-[#4A3B28]">
              {wedding.groom.firstName} &amp; {wedding.bride.firstName}
            </strong>
            . Enter the guest name below to update the live preview and share on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-start">
          {/* Left Column: Guest Input Form */}
          <section className="lg:col-span-5 royal-card rounded-2xl p-5 sm:p-7 space-y-5">
            <div className="flex items-center gap-2.5 border-b border-[#A88340]/25 pb-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8C6A2E] text-[#FEFBF5]">
                <UserPlus className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#4A3B28]">
                  Guest Details
                </h2>
                <p className="text-xs text-[#7B6648]">
                  Whom should this Nikah invitation be addressed to?
                </p>
              </div>
            </div>

            {/* Salutation */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5B4A32] mb-2">
                Salutation / Prefix
              </label>
              <div className="flex flex-wrap gap-2">
                {SALUTATIONS.map((prefix) => {
                  const active = salutation === prefix;
                  return (
                    <button
                      key={prefix || "none"}
                      type="button"
                      onClick={() => setSalutation(prefix)}
                      className={`rounded-full px-3.5 py-2 sm:py-1.5 text-xs font-medium border transition ${
                        active
                          ? "border-[#8C6A2E] bg-[#8C6A2E] text-[#FEFBF5] shadow-xs"
                          : "border-[#A88340]/40 bg-white text-[#5B4A32] hover:bg-[#F2E9D8]"
                      }`}
                    >
                      {prefix || "None"}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest Name */}
            <div>
              <label
                htmlFor="guest-name"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5B4A32] mb-1.5"
              >
                Guest / Family Name <span className="text-[#8C6A2E]">*</span>
              </label>
              <input
                id="guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g., Imran Qureshi & Family"
                className="w-full rounded-xl border border-[#A88340]/45 bg-white px-4 py-2.5 text-base sm:text-sm text-[#4A3B28] placeholder:text-[#A4937A] focus:border-[#8C6A2E] focus:outline-none focus:ring-2 focus:ring-[#8C6A2E]/15"
              />
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-[#7B6648]">Quick add:</span>
                {QUICK_SUFFIXES.map((suffix) => (
                  <button
                    key={suffix}
                    type="button"
                    onClick={() => appendSuffix(suffix)}
                    className="rounded-md border border-[#A88340]/35 bg-[#FEFBF5] px-2.5 py-1 text-[11px] font-medium text-[#8C6A2E] hover:bg-[#F2E9D8] transition"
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
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5B4A32] mb-1.5"
              >
                Guest City / Residence{" "}
                <span className="text-[#8E7A5B] font-normal">(Optional)</span>
              </label>
              <input
                id="guest-city"
                type="text"
                value={guestCity}
                onChange={(e) => setGuestCity(e.target.value)}
                placeholder="e.g., Barasat / Habra, North 24 Parganas"
                className="w-full rounded-xl border border-[#A88340]/45 bg-white px-4 py-2.5 text-base sm:text-sm text-[#4A3B28] placeholder:text-[#A4937A] focus:border-[#8C6A2E] focus:outline-none"
              />
            </div>

            {/* Functions Invited To */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5B4A32] mb-2">
                Functions Included in PDF
              </label>
              <div className="space-y-2">
                {wedding.events.map((ev) => {
                  const checked = effectiveSelectedEventIds.includes(ev.id);
                  return (
                    <label
                      key={ev.id}
                      className={`flex items-start gap-3 rounded-xl border px-3.5 py-3 sm:py-2.5 cursor-pointer transition ${
                        checked
                          ? "border-[#8C6A2E]/45 bg-[#FEFBF5]"
                          : "border-[#A88340]/25 bg-white/60 opacity-75"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleEvent(ev.id)}
                        className="mt-0.5 h-4 w-4 accent-[#8C6A2E] rounded shrink-0"
                      />
                      <div className="text-xs">
                        <p className="font-semibold text-[#4A3B28]">{ev.title}</p>
                        <p className="text-[#7B6648]">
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
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5B4A32] mb-1.5"
              >
                Personal Note / Dua <span className="text-[#8E7A5B] font-normal">(Optional)</span>
              </label>
              <textarea
                id="personal-note"
                rows={2}
                value={personalNote}
                onChange={(e) => setPersonalNote(e.target.value)}
                placeholder={wedding.defaultInviteNote}
                className="w-full rounded-xl border border-[#A88340]/45 bg-white px-4 py-2.5 text-base sm:text-sm text-[#4A3B28] placeholder:text-[#A4937A] focus:border-[#8C6A2E] focus:outline-none"
              />
            </div>

            {/* Guest WhatsApp Phone */}
            <div>
              <label
                htmlFor="whatsapp-phone"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5B4A32] mb-1.5"
              >
                Guest WhatsApp Number{" "}
                <span className="text-[#8E7A5B] font-normal">(Optional, with country code)</span>
              </label>
              <input
                id="whatsapp-phone"
                type="tel"
                inputMode="tel"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="e.g., +91 98765 43210 (blank = pick contact)"
                className="w-full rounded-xl border border-[#A88340]/45 bg-white px-4 py-2.5 text-base sm:text-sm text-[#4A3B28] placeholder:text-[#A4937A] focus:border-[#8C6A2E] focus:outline-none"
              />
            </div>
          </section>

          {/* Right Column: Live PDF Preview & WhatsApp Share */}
          <section id="preview-section" className="lg:col-span-7 space-y-5 scroll-mt-20">
            {/* Share & Download Action Card */}
            <div className="royal-card rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A2E]">
                    Ready to Send
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#4A3B28] break-words">
                    Invitation for {addressedGuest}
                  </h2>
                  <p className="text-xs text-[#7B6648] mt-0.5 break-all">
                    {pdfResult
                      ? `${pdfResult.fileName} • ${pdfResult.sizeKb} KB PDF`
                      : "Preparing personalized Nikah PDF..."}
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
                    <span>Share on WhatsApp</span>
                  </button>

                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={!pdfResult}
                      onClick={triggerPdfDownload}
                      className="justify-center inline-flex items-center gap-2 rounded-full bg-[#8C6A2E] hover:bg-[#725522] disabled:opacity-60 px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#FEFBF5] shadow-sm transition cursor-pointer"
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      <span>Download PDF</span>
                    </button>

                    {canShareFiles ? (
                      <button
                        type="button"
                        onClick={handleNativeSharePdf}
                        className="justify-center inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/50 bg-white px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#5B4A32] hover:bg-[#F2E9D8] transition cursor-pointer"
                      >
                        <Share2 className="h-4 w-4 shrink-0 text-[#8C6A2E]" />
                        <span>Share PDF</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="justify-center inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/45 bg-white px-3.5 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium text-[#5B4A32] hover:bg-[#F2E9D8] transition cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-700" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 text-[#8C6A2E]" />
                            <span>Copy Text</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {canShareFiles && (
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="justify-center inline-flex items-center gap-1.5 rounded-full border border-[#A88340]/45 bg-white px-3.5 py-2.5 min-h-[42px] text-xs font-medium text-[#5B4A32] hover:bg-[#F2E9D8] transition cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#8C6A2E]" />
                          <span>Copy Invite Text</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {statusMessage && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-700/25 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm text-emerald-900">
                  <Send className="h-4 w-4 mt-0.5 shrink-0 text-emerald-700" />
                  <span>{statusMessage}</span>
                </div>
              )}
            </div>

            {/* Preview Switcher + Live PDF Container */}
            <div className="royal-card rounded-2xl overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#A88340]/25 bg-[#F2E9D8]/75 px-3.5 sm:px-6 py-3">
                <div className="inline-flex rounded-full border border-[#A88340]/40 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setPreviewOverride("pdf")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition ${
                      previewMode === "pdf"
                        ? "bg-[#8C6A2E] text-[#FEFBF5]"
                        : "text-[#5B4A32] hover:text-[#8C6A2E]"
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Live PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewOverride("card")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition ${
                      previewMode === "card"
                        ? "bg-[#8C6A2E] text-[#FEFBF5]"
                        : "text-[#5B4A32] hover:text-[#8C6A2E]"
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Card Preview
                  </button>
                </div>

                {pdfUrl && (
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8C6A2E]/30 bg-white px-3 py-1.5 text-xs font-medium text-[#8C6A2E] hover:bg-[#8C6A2E] hover:text-[#FEFBF5] transition"
                  >
                    <span>Open PDF</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {previewMode === "pdf" ? (
                <div className="bg-[#EBE1CE] p-2.5 sm:p-5">
                  {pdfUrl ? (
                    <div className="space-y-3">
                      <iframe
                        src={`${pdfUrl}#toolbar=0&navpanes=0`}
                        title={`PDF Preview for ${addressedGuest}`}
                        className="w-full h-[500px] sm:h-[740px] rounded-xl border border-[#A88340]/40 bg-white shadow-inner"
                      />
                      <p className="text-center text-xs text-[#6E5A3E] px-2">
                        On mobile browsers that don&apos;t render PDFs inline, tap{" "}
                        <button
                          type="button"
                          onClick={() => setPreviewOverride("card")}
                          className="font-semibold text-[#8C6A2E] underline"
                        >
                          Card Preview
                        </button>{" "}
                        or &ldquo;Open PDF&rdquo;.
                      </p>
                    </div>
                  ) : (
                    <div className="flex h-[420px] items-center justify-center text-sm text-[#6E5A3E]">
                      Generating Nikah PDF preview...
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-3 sm:p-6 bg-[#F9F4EA] space-y-3">
                  <InvitationPreviewCard wedding={wedding} guest={guestInput} />
                  {isMobile && pdfUrl && (
                    <p className="text-center text-xs text-[#6E5A3E]">
                      This mobile preview matches your generated A4 PDF. Tap{" "}
                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#8C6A2E] underline"
                      >
                        Open PDF
                      </a>{" "}
                      above to view the raw document.
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-[#A88340]/25 bg-[#F2E9D8]/70 py-5 px-4 text-center">
        <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-[#5B4A32]">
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
      </footer>

      {/* Mobile Sticky Quick Action Bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 border-t border-[#A88340]/35 bg-[#F9F4EA]/95 backdrop-blur-md px-3.5 py-2.5 shadow-[0_-8px_24px_-12px_rgba(91,74,50,0.2)]">
        <div className="mx-auto max-w-lg flex items-center gap-2">
          <button
            type="button"
            disabled={!pdfResult}
            onClick={handleShareWhatsApp}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] disabled:opacity-60 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white shadow-sm active:scale-[0.99] transition"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>Share on WhatsApp</span>
          </button>
          <button
            type="button"
            disabled={!pdfResult}
            onClick={triggerPdfDownload}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#8C6A2E] disabled:opacity-60 px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#FEFBF5] shadow-sm transition"
            aria-label="Download PDF"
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
        <div className="min-h-screen flex items-center justify-center text-sm text-[#8C6A2E]">
          Loading personalized Nikah invitation builder...
        </div>
      }
    >
      <InviteGeneratorInner />
    </Suspense>
  );
}
