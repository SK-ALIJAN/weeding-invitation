import { jsPDF } from "jspdf";
import { WeddingDetails, WeddingEvent } from "@/data/wedding";

export interface GuestInviteInput {
  salutation: string;
  guestName: string;
  guestCity: string;
  personalNote: string;
  selectedEventIds: string[];
}

export interface GeneratedPdfResult {
  blob: Blob;
  fileName: string;
  sizeKb: number;
}

interface CachedCoupleAsset {
  dataUrl: string;
  aspectRatio: number;
}

let cachedCouplePromise: Promise<CachedCoupleAsset | null> | null = null;
let cachedPdfBackgroundPromise: Promise<string | null> | null = null;

async function loadNikahCoupleAsset(): Promise<CachedCoupleAsset | null> {
  if (typeof window === "undefined") return null;
  if (!cachedCouplePromise) {
    cachedCouplePromise = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth || 600;
          canvas.height = img.naturalHeight || 800;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(null);
            return;
          }
          ctx.drawImage(img, 0, 0);
          resolve({
            dataUrl: canvas.toDataURL("image/jpeg", 0.92),
            aspectRatio: canvas.width / canvas.height,
          });
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = "/images/nikah-couple.jpg";
    });
  }
  return cachedCouplePromise;
}

function drawCanvasLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angleRad: number,
  length: number,
  width: number,
  fillAlpha = 0.5
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angleRad);

  const grad = ctx.createLinearGradient(0, 0, length, 0);
  grad.addColorStop(0, `rgba(140, 106, 46, ${fillAlpha + 0.15})`);
  grad.addColorStop(0.55, `rgba(190, 152, 82, ${fillAlpha})`);
  grad.addColorStop(1, `rgba(229, 202, 142, ${fillAlpha + 0.08})`);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.45, -width, length, 0);
  ctx.quadraticCurveTo(length * 0.45, width, 0, 0);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = "rgba(140, 106, 46, 0.72)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Central leaf vein
  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.quadraticCurveTo(length * 0.5, -width * 0.06, length * 0.9, 0);
  ctx.strokeStyle = "rgba(120, 88, 34, 0.55)";
  ctx.lineWidth = 0.85;
  ctx.stroke();

  ctx.restore();
}

function drawCanvasBlossom(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  const petals = 8;
  for (let i = 0; i < petals; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / petals);
    ctx.beginPath();
    ctx.ellipse(radius * 0.62, 0, radius * 0.48, radius * 0.24, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 252, 245, 0.88)";
    ctx.fill();
    ctx.strokeStyle = "rgba(168, 131, 64, 0.45)";
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.26, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(201, 158, 72, 0.88)";
  ctx.fill();
  ctx.restore();
}

function drawCanvasBotanicalCorner(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  corner: "tl" | "tr" | "bl" | "br"
) {
  ctx.save();

  if (corner === "tr") {
    ctx.translate(canvasWidth, 0);
    ctx.scale(-1, 1);
  } else if (corner === "bl") {
    ctx.translate(0, canvasHeight);
    ctx.scale(1, -1);
  } else if (corner === "br") {
    ctx.translate(canvasWidth, canvasHeight);
    ctx.scale(-1, -1);
  }

  // Soft watercolor splash behind corner leaves
  const wash = ctx.createRadialGradient(55, 55, 10, 80, 80, 210);
  wash.addColorStop(0, "rgba(216, 189, 134, 0.34)");
  wash.addColorStop(0.55, "rgba(229, 209, 168, 0.16)");
  wash.addColorStop(1, "rgba(249, 244, 234, 0)");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 310, 310);

  // Main sweeping curved botanical stem
  ctx.beginPath();
  ctx.moveTo(16, 260);
  ctx.bezierCurveTo(28, 155, 76, 82, 245, 20);
  ctx.strokeStyle = "rgba(140, 106, 46, 0.75)";
  ctx.lineWidth = 1.9;
  ctx.stroke();

  // Secondary inner olive branch
  ctx.beginPath();
  ctx.moveTo(46, 178);
  ctx.quadraticCurveTo(106, 112, 198, 66);
  ctx.strokeStyle = "rgba(158, 123, 59, 0.65)";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Leaves along primary stem
  drawCanvasLeaf(ctx, 26, 212, -1.95, 42, 13, 0.48);
  drawCanvasLeaf(ctx, 32, 198, -0.75, 36, 11, 0.42);
  drawCanvasLeaf(ctx, 48, 158, -2.05, 46, 14, 0.54);
  drawCanvasLeaf(ctx, 64, 135, -0.58, 40, 12, 0.45);
  drawCanvasLeaf(ctx, 88, 104, -1.78, 45, 14, 0.5);
  drawCanvasLeaf(ctx, 118, 78, -0.38, 44, 13, 0.48);
  drawCanvasLeaf(ctx, 146, 56, -1.42, 40, 12, 0.52);
  drawCanvasLeaf(ctx, 182, 38, -0.22, 42, 12, 0.46);
  drawCanvasLeaf(ctx, 214, 26, -0.92, 34, 10, 0.44);

  // Leaves along secondary inner sprig
  drawCanvasLeaf(ctx, 94, 124, 0.25, 34, 10, 0.4);
  drawCanvasLeaf(ctx, 132, 96, -0.82, 34, 10, 0.42);
  drawCanvasLeaf(ctx, 166, 80, 0.14, 32, 9.5, 0.38);

  // Delicate white-gold daisy blossoms & buds
  drawCanvasBlossom(ctx, 82, 62, 14);
  drawCanvasBlossom(ctx, 56, 98, 10);
  drawCanvasBlossom(ctx, 152, 98, 11);

  const buds = [
    { x: 112, y: 46, r: 3.4 },
    { x: 122, y: 52, r: 2.6 },
    { x: 42, y: 126, r: 3.0 },
    { x: 204, y: 56, r: 3.0 },
    { x: 232, y: 34, r: 2.6 },
  ];
  buds.forEach((b) => {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(175, 140, 74, 0.72)";
    ctx.fill();
  });

  ctx.restore();
}

async function getThemedPdfBackground(): Promise<string | null> {
  if (typeof document === "undefined") return null;
  if (!cachedPdfBackgroundPromise) {
    cachedPdfBackgroundPromise = Promise.resolve().then(() => {
      try {
        const w = 1050; // A4 ratio 1 : 1.414
        const h = 1485;
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return null;

        // Warm Ivory Parchment Base
        ctx.fillStyle = "#F9F4EA";
        ctx.fillRect(0, 0, w, h);

        // Soft ambient center champagne glow
        const centerGlow = ctx.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, 680);
        centerGlow.addColorStop(0, "rgba(255, 252, 245, 0.72)");
        centerGlow.addColorStop(1, "rgba(244, 234, 214, 0.25)");
        ctx.fillStyle = centerGlow;
        ctx.fillRect(0, 0, w, h);

        // Subtle Islamic 8-point Star Geometric Lattice Watermark across page
        ctx.save();
        ctx.strokeStyle = "rgba(168, 131, 64, 0.055)";
        ctx.lineWidth = 1.1;
        const tile = 150;
        for (let gx = tile / 2; gx < w; gx += tile) {
          for (let gy = tile / 2; gy < h; gy += tile) {
            ctx.beginPath();
            ctx.arc(gx, gy, 28, 0, Math.PI * 2);
            ctx.stroke();

            ctx.beginPath();
            for (let k = 0; k < 8; k++) {
              const a = (k * Math.PI) / 4;
              const r = k % 2 === 0 ? 48 : 22;
              const px = gx + Math.cos(a) * r;
              const py = gy + Math.sin(a) * r;
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
          }
        }
        ctx.restore();

        // Faint Islamic Mihrab Arch & Dome Watermark in Center Background
        ctx.save();
        ctx.strokeStyle = "rgba(168, 131, 64, 0.085)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w / 2, 150);
        ctx.bezierCurveTo(w / 2 - 220, 260, w / 2 - 360, 420, w / 2 - 360, 640);
        ctx.lineTo(w / 2 - 360, h - 180);
        ctx.lineTo(w / 2 + 360, h - 180);
        ctx.lineTo(w / 2 + 360, 640);
        ctx.bezierCurveTo(w / 2 + 360, 420, w / 2 + 220, 260, w / 2, 150);
        ctx.stroke();

        // Subtle inner arch silhouette
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(w / 2, 178);
        ctx.bezierCurveTo(w / 2 - 195, 280, w / 2 - 330, 430, w / 2 - 330, 640);
        ctx.lineTo(w / 2 - 330, h - 205);
        ctx.lineTo(w / 2 + 330, h - 205);
        ctx.lineTo(w / 2 + 330, 640);
        ctx.bezierCurveTo(w / 2 + 330, 430, w / 2 + 195, 280, w / 2, 178);
        ctx.stroke();
        ctx.restore();

        // 4-Corner Rich Botanical Leaf & Blossom Sprays
        drawCanvasBotanicalCorner(ctx, w, h, "tl");
        drawCanvasBotanicalCorner(ctx, w, h, "tr");
        drawCanvasBotanicalCorner(ctx, w, h, "bl");
        drawCanvasBotanicalCorner(ctx, w, h, "br");

        return canvas.toDataURL("image/jpeg", 0.9);
      } catch {
        return null;
      }
    });
  }
  return cachedPdfBackgroundPromise;
}

async function renderArabicBismillahPng(arabicText: string): Promise<string | null> {
  if (typeof document === "undefined") return null;
  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 140;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#8C6A2E";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "rtl";
    ctx.font = 'bold 64px "Amiri", "Traditional Arabic", "Noto Naskh Arabic", serif';
    ctx.fillText(arabicText, canvas.width / 2, canvas.height / 2);

    return canvas.toDataURL("image/png");
  } catch {
    return null;
  }
}

function drawFourPointStar(doc: jsPDF, cx: number, cy: number, r: number) {
  doc.setFillColor(158, 123, 59);
  const inner = r * 0.3;
  doc.triangle(cx, cy - r, cx - inner, cy, cx + inner, cy, "F");
  doc.triangle(cx, cy + r, cx - inner, cy, cx + inner, cy, "F");
  doc.triangle(cx - r, cy, cx, cy - inner, cx, cy + inner, "F");
  doc.triangle(cx + r, cy, cx, cy - inner, cx, cy + inner, "F");
}

function drawSmallHeart(doc: jsPDF, cx: number, cy: number, size: number) {
  doc.setFillColor(158, 123, 59);
  doc.circle(cx - size * 0.45, cy - size * 0.2, size * 0.48, "F");
  doc.circle(cx + size * 0.45, cy - size * 0.2, size * 0.48, "F");
  doc.triangle(
    cx - size * 0.9,
    cy - size * 0.05,
    cx + size * 0.9,
    cy - size * 0.05,
    cx,
    cy + size * 0.95,
    "F"
  );
}

function drawRoyalPageFrame(
  doc: jsPDF,
  pageWidth: number,
  pageHeight: number,
  bgDataUrl: string | null
) {
  const centerX = pageWidth / 2;

  if (bgDataUrl) {
    doc.addImage(bgDataUrl, "JPEG", 0, 0, pageWidth, pageHeight);
  } else {
    doc.setFillColor(249, 244, 234);
    doc.rect(0, 0, pageWidth, pageHeight, "F");
  }

  // Double Champagne Gold Hairline Frame
  doc.setDrawColor(184, 152, 88);
  doc.setLineWidth(0.55);
  doc.rect(10.5, 10.5, pageWidth - 21, pageHeight - 21);

  doc.setDrawColor(208, 182, 130);
  doc.setLineWidth(0.25);
  doc.rect(13, 13, pageWidth - 26, pageHeight - 26);

  drawFourPointStar(doc, 13, 13, 1.5);
  drawFourPointStar(doc, pageWidth - 13, 13, 1.5);
  drawFourPointStar(doc, 13, pageHeight - 13, 1.5);
  drawFourPointStar(doc, pageWidth - 13, pageHeight - 13, 1.5);

  doc.setFillColor(249, 244, 234);
  doc.rect(centerX - 6, 8.5, 12, 6, "F");
  drawFourPointStar(doc, centerX, 11.5, 2.7);
}

function drawHeartDivider(doc: jsPDF, centerX: number, y: number, halfWidth = 46) {
  doc.setDrawColor(184, 152, 88);
  doc.setLineWidth(0.35);
  doc.line(centerX - halfWidth, y, centerX - 6, y);
  doc.line(centerX + 6, y, centerX + halfWidth, y);
  drawSmallHeart(doc, centerX, y, 2.0);
}

function drawSwirlFlourish(doc: jsPDF, centerX: number, y: number) {
  doc.setDrawColor(158, 123, 59);
  doc.setLineWidth(0.36);
  doc.line(centerX - 40, y, centerX - 7, y);
  doc.line(centerX + 7, y, centerX + 40, y);
  doc.circle(centerX - 41, y, 0.85, "S");
  doc.circle(centerX + 41, y, 0.85, "S");
  drawSmallHeart(doc, centerX, y, 2.1);
}

function sanitizeFileName(name: string): string {
  const cleaned = name
    .trim()
    .replace(/[^a-zA-Z0-9\s_-]/g, "")
    .replace(/\s+/g, "_");
  return cleaned || "Honored_Guest";
}

export async function generateInvitationPdf(
  wedding: WeddingDetails,
  guest: GuestInviteInput
): Promise<GeneratedPdfResult> {
  const [bismillahPng, coupleAsset, bgDataUrl] = await Promise.all([
    renderArabicBismillahPng(wedding.arabicBismillah),
    loadNikahCoupleAsset(),
    getThemedPdfBackground(),
  ]);

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const centerX = pageWidth / 2;

  const rawName = guest.guestName.trim() || "Valued Guest & Family";
  const addressedGuest = guest.salutation.trim()
    ? `${guest.salutation.trim()} ${rawName}`
    : rawName;

  const selectedEvents: WeddingEvent[] =
    guest.selectedEventIds.length > 0
      ? wedding.events.filter((e) => guest.selectedEventIds.includes(e.id))
      : wedding.events;

  const boubhatEvent =
    wedding.events.find((e) => e.id === "boubhat") ?? wedding.events[wedding.events.length - 1];

  // ============================================================================
  // PAGE 1: ROYAL NIKAH COVER, GUEST INVITE & KEY DATES
  // ============================================================================
  drawRoyalPageFrame(doc, pageWidth, pageHeight, bgDataUrl);

  let y = 20;

  // Arabic Bismillah
  if (bismillahPng) {
    const bWidth = 76;
    const bHeight = (140 / 960) * bWidth;
    doc.addImage(bismillahPng, "PNG", centerX - bWidth / 2, y, bWidth, bHeight);
    y += bHeight + 2;
  } else {
    doc.setFont("times", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(140, 106, 46);
    doc.text(wedding.sacredHeader.toUpperCase(), centerX, y + 5, { align: "center" });
    y += 9;
  }

  // Assalamu Alaikum & Quranic Verse
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(91, 74, 50);
  doc.text("ASSALAMU ALAIKUM WARAHMATULLAHI WABARAKATUH", centerX, y + 2, {
    align: "center",
  });
  y += 6;

  doc.setFont("times", "italic");
  doc.setFontSize(10.5);
  doc.setTextColor(123, 102, 72);
  doc.text(wedding.quranicVerse, centerX, y + 1, { align: "center" });
  y += 9;

  // "YOU ARE CORDIALLY INVITED TO"
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(91, 74, 50);
  doc.text("YOU ARE CORDIALLY INVITED TO", centerX, y, { align: "center" });
  doc.setDrawColor(184, 152, 88);
  doc.setLineWidth(0.28);
  doc.line(centerX - 64, y - 1, centerX - 33, y - 1);
  doc.line(centerX + 33, y - 1, centerX + 64, y - 1);
  y += 9.5;

  // Calligraphic "Save the Date"
  doc.setFont("times", "italic");
  doc.setFontSize(26);
  doc.setTextColor(140, 106, 46);
  doc.text("Save the Date", centerX, y, { align: "center" });
  y += 2.5;

  // Nikah Couple & Masjid Dome Illustration
  if (coupleAsset) {
    const imgHeight = 60;
    const imgWidth = imgHeight * coupleAsset.aspectRatio;
    doc.addImage(
      coupleAsset.dataUrl,
      "JPEG",
      centerX - imgWidth / 2,
      y,
      imgWidth,
      imgHeight
    );
    y += imgHeight + 4;
  } else {
    y += 6;
  }

  // Couple Headline ("Mamud Karim weds Tanjila Khatun")
  const coupleLine = `${wedding.groom.fullName}  weds  ${wedding.bride.fullName}`;
  doc.setFont("times", "bolditalic");
  doc.setFontSize(23);
  doc.setTextColor(140, 106, 46);
  if (doc.getTextWidth(coupleLine) > 158) {
    doc.setFontSize(20);
  }
  doc.text(coupleLine, centerX, y, { align: "center" });
  y += 5;

  drawSwirlFlourish(doc, centerX, y);
  y += 7;

  // Highlighted Personalized Guest Invitation Card
  doc.setFont("times", "bold");
  doc.setFontSize(16);
  const guestNameLines = doc.splitTextToSize(addressedGuest, 140);
  const hasCity = guest.guestCity.trim().length > 0;
  const boxHeight = 14 + guestNameLines.length * 6.5 + (hasCity ? 5.5 : 0);

  doc.setFillColor(254, 251, 245);
  doc.setDrawColor(168, 131, 64);
  doc.setLineWidth(0.45);
  doc.roundedRect(24, y, pageWidth - 48, boxHeight, 3, 3, "FD");
  doc.setDrawColor(218, 195, 148);
  doc.setLineWidth(0.2);
  doc.roundedRect(25.5, y + 1.5, pageWidth - 51, boxHeight - 3, 2.2, 2.2);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.setTextColor(140, 106, 46);
  doc.text("CORDIALLY INVITING", centerX, y + 6.5, { align: "center" });

  doc.setFont("times", "bold");
  doc.setFontSize(16);
  doc.setTextColor(74, 59, 40);
  doc.text(guestNameLines, centerX, y + 13.5, { align: "center" });

  if (hasCity) {
    doc.setFont("times", "italic");
    doc.setFontSize(10);
    doc.setTextColor(123, 102, 72);
    doc.text(guest.guestCity.trim(), centerX, y + 14 + guestNameLines.length * 6.5, {
      align: "center",
    });
  }

  y += boxHeight + 6.5;

  // Tagline
  doc.setFont("times", "italic");
  doc.setFontSize(10);
  doc.setTextColor(91, 74, 50);
  const taglineLines = doc.splitTextToSize(wedding.tagline, 154);
  doc.text(taglineLines, centerX, y, { align: "center" });
  y += taglineLines.length * 4.5 + 5.5;

  // Clean 3-Column Date & Venue Card
  const stripX = 20;
  const stripW = pageWidth - 40;
  const colW = stripW / 3;
  const col1Center = stripX + colW * 0.5;
  const col2Center = stripX + colW * 1.5;
  const col3Center = stripX + colW * 2.5;

  doc.setFont("times", "bold");
  doc.setFontSize(9.2);
  const marDateLines = doc.splitTextToSize(wedding.weddingDateDisplay, colW - 8);
  const venueSummaryLines = doc.splitTextToSize(wedding.venueName, colW - 8);
  const bouDateLines = doc.splitTextToSize(
    boubhatEvent ? boubhatEvent.date : "Monday, 21st December 2026",
    colW - 8
  );
  const maxMiddleLines = Math.max(
    marDateLines.length,
    venueSummaryLines.length,
    bouDateLines.length
  );
  const stripH = 16 + maxMiddleLines * 4.5 + 6;

  doc.setFillColor(254, 251, 245);
  doc.setDrawColor(168, 131, 64);
  doc.setLineWidth(0.35);
  doc.roundedRect(stripX, y, stripW, stripH, 2.5, 2.5, "FD");

  doc.setDrawColor(214, 194, 154);
  doc.setLineWidth(0.25);
  doc.line(stripX + colW, y + 3.5, stripX + colW, y + stripH - 3.5);
  doc.line(stripX + colW * 2, y + 3.5, stripX + colW * 2, y + stripH - 3.5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.setTextColor(140, 106, 46);
  doc.text("MARRIAGE DAY", col1Center, y + 6.5, { align: "center" });
  doc.text("GROOM'S RESIDENCE", col2Center, y + 6.5, { align: "center" });
  doc.text("PROTIBHOJ / BOUBHAT", col3Center, y + 6.5, { align: "center" });

  doc.setFont("times", "bold");
  doc.setFontSize(9.2);
  doc.setTextColor(74, 59, 40);
  doc.text(marDateLines, col1Center, y + 12.2, { align: "center" });
  doc.text(venueSummaryLines, col2Center, y + 12.2, { align: "center" });
  doc.text(bouDateLines, col3Center, y + 12.2, { align: "center" });

  const subY = y + 12.5 + maxMiddleLines * 4.5;
  doc.setFont("times", "italic");
  doc.setFontSize(8.4);
  doc.setTextColor(123, 102, 72);
  doc.text("04 Poush 1433 (Bangla)", col1Center, subY, { align: "center" });
  doc.text(`P.O. ${wedding.groom.postOffice}, ${wedding.groom.policeStation}`, col2Center, subY, {
    align: "center",
  });
  doc.text(
    boubhatEvent ? boubhatEvent.banglaDate : "05 Poush 1433 (Bangla)",
    col3Center,
    subY,
    { align: "center" }
  );

  doc.setFont("times", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(123, 102, 72);
  doc.text(
    "Page 1 of 2  •  Please see next page for Full Family Details, Ceremonies & Directions",
    centerX,
    pageHeight - 17,
    { align: "center" }
  );

  // ============================================================================
  // PAGE 2: FULL COUPLE & FAMILY DETAILS, CEREMONIES, DUA & TOTO DIRECTIONS
  // ============================================================================
  doc.addPage("a4", "portrait");
  drawRoyalPageFrame(doc, pageWidth, pageHeight, bgDataUrl);

  let y2 = 22;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  doc.setTextColor(140, 106, 46);
  doc.text("INSHA'ALLAH  •  WEDDING PROGRAMME & FAMILY DETAILS", centerX, y2, {
    align: "center",
  });
  y2 += 7.5;

  doc.setFont("times", "bolditalic");
  doc.setFontSize(20);
  doc.setTextColor(140, 106, 46);
  doc.text(`${wedding.groom.fullName}  weds  ${wedding.bride.fullName}`, centerX, y2, {
    align: "center",
  });
  y2 += 4.5;

  drawSwirlFlourish(doc, centerX, y2);
  y2 += 6.5;

  // Quranic Surah Ar-Rum (30:21) Dua Card
  doc.setFont("times", "italic");
  doc.setFontSize(9.2);
  const quranLines = doc.splitTextToSize(wedding.coupleStory, 156);
  const quranBoxH = 8 + quranLines.length * 4.4 + 6;

  doc.setFillColor(254, 251, 245);
  doc.setDrawColor(184, 152, 88);
  doc.setLineWidth(0.32);
  doc.roundedRect(20, y2, pageWidth - 40, quranBoxH, 2.5, 2.5, "FD");

  doc.setFont("times", "italic");
  doc.setFontSize(9.2);
  doc.setTextColor(74, 59, 40);
  doc.text(quranLines, centerX, y2 + 6.2, { align: "center" });

  doc.setFont("times", "normal");
  doc.setFontSize(8);
  doc.setTextColor(123, 102, 72);
  doc.text(wedding.blessingLine, centerX, y2 + 7.2 + quranLines.length * 4.4, {
    align: "center",
  });

  y2 += quranBoxH + 7;

  // Groom & Bride Full Detailed Cards
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(140, 106, 46);
  doc.text("THE GROOM & THE BRIDE", centerX, y2, { align: "center" });
  y2 += 3.5;

  const cardW = 82;
  const leftCardX = 20;
  const rightCardX = pageWidth - 20 - cardW;
  const cardH = 44;

  doc.setFillColor(254, 251, 245);
  doc.setDrawColor(168, 131, 64);
  doc.setLineWidth(0.35);
  doc.roundedRect(leftCardX, y2, cardW, cardH, 2.5, 2.5, "FD");
  doc.roundedRect(rightCardX, y2, cardW, cardH, 2.5, 2.5, "FD");

  const drawPersonCard = (
    x: number,
    badge: string,
    person: WeddingDetails["groom"]
  ) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.4);
    doc.setTextColor(140, 106, 46);
    doc.text(badge, x + 5, y2 + 6);

    doc.setFont("times", "bold");
    doc.setFontSize(13.5);
    doc.setTextColor(74, 59, 40);
    doc.text(person.fullName, x + 5, y2 + 12);

    doc.setFont("times", "italic");
    doc.setFontSize(9.2);
    doc.setTextColor(91, 74, 50);
    const careOfLines = doc.splitTextToSize(`C/o. ${person.careOf}`, cardW - 10);
    doc.text(careOfLines, x + 5, y2 + 17.2);

    doc.setDrawColor(218, 200, 165);
    doc.setLineWidth(0.25);
    doc.line(x + 5, y2 + 20.5, x + cardW - 5, y2 + 20.5);

    doc.setFont("times", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(74, 59, 40);
    doc.text(`Vill. :  ${person.village}`, x + 5, y2 + 25.5);
    doc.text(`P.O. :  ${person.postOffice}   •   P.S. :  ${person.policeStation}`, x + 5, y2 + 30.5);
    doc.text(`Dist. :  ${person.district}`, x + 5, y2 + 35.5);
    doc.setFont("times", "bold");
    doc.text(`Pin   :  ${person.pin}`, x + 5, y2 + 40.5);
  };

  drawPersonCard(leftCardX, "THE GROOM", wedding.groom);
  drawPersonCard(rightCardX, "THE BRIDE", wedding.bride);

  y2 += cardH + 7;

  // Detailed Ceremonies Section
  if (selectedEvents.length > 0) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(140, 106, 46);
    doc.text("AUSPICIOUS WEDDING CEREMONIES", centerX, y2, { align: "center" });
    y2 += 3.5;

    const rowHeight = 20;
    const scheduleHeight = selectedEvents.length * rowHeight + 4;
    doc.setFillColor(254, 251, 245);
    doc.setDrawColor(168, 131, 64);
    doc.setLineWidth(0.35);
    doc.roundedRect(20, y2, pageWidth - 40, scheduleHeight, 2.5, 2.5, "FD");

    let rowY = y2 + 6.5;
    selectedEvents.forEach((ev, idx) => {
      doc.setFont("times", "bold");
      doc.setFontSize(11.5);
      doc.setTextColor(74, 59, 40);
      doc.text(`${idx + 1}. ${ev.title}`, 25, rowY);

      doc.setFont("times", "italic");
      doc.setFontSize(8.8);
      doc.setTextColor(123, 102, 72);
      doc.text(ev.subtitle, 25, rowY + 4.4);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      doc.setTextColor(140, 106, 46);
      doc.text(ev.date, pageWidth - 25, rowY, { align: "right" });

      doc.setFont("times", "italic");
      doc.setFontSize(8.4);
      doc.setTextColor(140, 106, 46);
      doc.text(ev.banglaDate, pageWidth - 25, rowY + 4.4, { align: "right" });

      doc.setFont("times", "normal");
      doc.setFontSize(8.6);
      doc.setTextColor(74, 59, 40);
      const tvLines = doc.splitTextToSize(`Time: ${ev.time}   •   Venue: ${ev.venue}`, 158);
      doc.text(tvLines[0] ?? "", 25, rowY + 9.4);

      if (idx < selectedEvents.length - 1) {
        doc.setDrawColor(225, 210, 180);
        doc.setLineWidth(0.25);
        doc.line(25, rowY + 14.2, pageWidth - 25, rowY + 14.2);
      }
      rowY += rowHeight;
    });

    y2 += scheduleHeight + 7;
  }

  // Groom's Residence & Toto Route Guide
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(140, 106, 46);
  doc.text("GROOM'S RESIDENCE & ROUTE DIRECTIONS", centerX, y2, { align: "center" });
  y2 += 3.5;

  const boxInnerMaxWidth = pageWidth - 52;

  doc.setFont("times", "bold");
  doc.setFontSize(9.4);
  const addrLines = doc.splitTextToSize(wedding.venueAddress, boxInnerMaxWidth);

  doc.setFont("times", "normal");
  doc.setFontSize(8.8);
  const wrappedDirections = wedding.directions.map((dir) =>
    doc.splitTextToSize(`•  ${dir}`, boxInnerMaxWidth)
  );
  const totalDirLines = wrappedDirections.reduce((acc, lines) => acc + lines.length, 0);

  const dirBoxH = 10 + addrLines.length * 4.5 + totalDirLines * 4.4;

  doc.setFillColor(254, 251, 245);
  doc.setDrawColor(168, 131, 64);
  doc.setLineWidth(0.35);
  doc.roundedRect(20, y2, pageWidth - 40, dirBoxH, 2.5, 2.5, "FD");

  doc.setFont("times", "bold");
  doc.setFontSize(9.4);
  doc.setTextColor(74, 59, 40);
  doc.text(addrLines, 25, y2 + 6);

  let dirY = y2 + 7.2 + addrLines.length * 4.5;
  doc.setFont("times", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(91, 74, 50);
  wrappedDirections.forEach((lines) => {
    doc.text(lines, 25, dirY);
    dirY += lines.length * 4.4;
  });

  y2 += dirBoxH + 7;

  // Personal Note / Dua
  const noteText = guest.personalNote.trim() || wedding.defaultInviteNote;
  doc.setFont("times", "italic");
  doc.setFontSize(9.2);
  doc.setTextColor(91, 74, 50);
  const noteLines = doc.splitTextToSize(`"${noteText}"`, 156);
  doc.text(noteLines, centerX, y2, { align: "center" });

  // Bottom Inviting Families & Closing Blessing
  const footerY = Math.max(y2 + noteLines.length * 4.4 + 6, pageHeight - 36);
  drawHeartDivider(doc, centerX, footerY - 4.5, 46);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.setTextColor(140, 106, 46);
  doc.text("WITH WARM REGARDS & DUAS FROM", centerX, footerY, { align: "center" });

  doc.setFont("times", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(74, 59, 40);
  const familiesLine = wedding.rsvpContacts
    .map((c) => `${c.name} (${c.relation} • ${c.phone})`)
    .join("   |   ");
  const famLines = doc.splitTextToSize(familiesLine, 160);
  doc.text(famLines, centerX, footerY + 4.5, { align: "center" });

  if (wedding.helpPhone?.trim()) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    doc.setTextColor(140, 106, 46);
    doc.text(
      `${wedding.helpLabel}: ${wedding.helpPhone}`,
      centerX,
      footerY + 5 + famLines.length * 4.2,
      { align: "center" }
    );
  }

  doc.setFont("times", "bold");
  doc.setFontSize(8.8);
  doc.setTextColor(140, 106, 46);
  doc.text("YOUR DUAS & PRESENCE ARE THE GREATEST GIFT", centerX, pageHeight - 16.5, {
    align: "center",
  });

  const blob = doc.output("blob");
  const fileName = `Nikah_Invitation_${sanitizeFileName(rawName)}.pdf`;
  const sizeKb = Math.max(1, Math.round(blob.size / 1024));

  return { blob, fileName, sizeKb };
}
