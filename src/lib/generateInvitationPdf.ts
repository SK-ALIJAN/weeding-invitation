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
  img: HTMLImageElement;
  aspectRatio: number;
}

interface ResolvedFonts {
  display: string;
  script: string;
  sans: string;
  arabic: string;
}

const PAGE_W = 1240; // A4 ratio 210:297 (~150 DPI)
const PAGE_H = 1754;

let cachedCouplePromise: Promise<CachedCoupleAsset | null> | null = null;
let cachedBackdropCanvasPromise: Promise<HTMLCanvasElement | null> | null = null;

function getResolvedFontFamily(className: string, fallback: string): string {
  if (typeof document === "undefined") return fallback;
  const el = document.createElement("span");
  el.className = className;
  el.style.position = "absolute";
  el.style.visibility = "hidden";
  el.style.pointerEvents = "none";
  document.body.appendChild(el);
  const family = window.getComputedStyle(el).fontFamily || fallback;
  el.remove();
  return family;
}

async function resolveAppFonts(): Promise<ResolvedFonts> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }
  return {
    display: getResolvedFontFamily("font-display", '"Noto Serif Bengali", Georgia, serif'),
    script: getResolvedFontFamily("font-script", '"Galada", "Noto Serif Bengali", cursive'),
    sans: getResolvedFontFamily("font-sans", '"Noto Sans Bengali", system-ui, sans-serif'),
    arabic: getResolvedFontFamily("font-arabic", '"Amiri", "Traditional Arabic", serif'),
  };
}

async function loadNikahCoupleAsset(): Promise<CachedCoupleAsset | null> {
  if (typeof window === "undefined") return null;
  if (!cachedCouplePromise) {
    cachedCouplePromise = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const w = img.naturalWidth || 600;
        const h = img.naturalHeight || 800;
        resolve({ img, aspectRatio: w / h });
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
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.quadraticCurveTo(length * 0.5, -width * 0.06, length * 0.9, 0);
  ctx.strokeStyle = "rgba(120, 88, 34, 0.55)";
  ctx.lineWidth = 0.95;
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
    ctx.lineWidth = 0.8;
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

  const wash = ctx.createRadialGradient(65, 65, 12, 95, 95, 245);
  wash.addColorStop(0, "rgba(216, 189, 134, 0.34)");
  wash.addColorStop(0.55, "rgba(229, 209, 168, 0.16)");
  wash.addColorStop(1, "rgba(249, 244, 234, 0)");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 360, 360);

  ctx.beginPath();
  ctx.moveTo(18, 305);
  ctx.bezierCurveTo(32, 182, 88, 96, 288, 24);
  ctx.strokeStyle = "rgba(140, 106, 46, 0.75)";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(54, 208);
  ctx.quadraticCurveTo(124, 132, 232, 78);
  ctx.strokeStyle = "rgba(158, 123, 59, 0.65)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  drawCanvasLeaf(ctx, 30, 248, -1.95, 48, 15, 0.48);
  drawCanvasLeaf(ctx, 38, 232, -0.75, 42, 13, 0.42);
  drawCanvasLeaf(ctx, 56, 185, -2.05, 52, 16, 0.54);
  drawCanvasLeaf(ctx, 74, 158, -0.58, 46, 14, 0.45);
  drawCanvasLeaf(ctx, 104, 122, -1.78, 52, 16, 0.5);
  drawCanvasLeaf(ctx, 138, 92, -0.38, 50, 15, 0.48);
  drawCanvasLeaf(ctx, 172, 66, -1.42, 46, 14, 0.52);
  drawCanvasLeaf(ctx, 214, 44, -0.22, 48, 14, 0.46);
  drawCanvasLeaf(ctx, 252, 30, -0.92, 40, 12, 0.44);

  drawCanvasLeaf(ctx, 110, 146, 0.25, 40, 12, 0.4);
  drawCanvasLeaf(ctx, 155, 112, -0.82, 40, 12, 0.42);
  drawCanvasLeaf(ctx, 195, 94, 0.14, 38, 11, 0.38);

  drawCanvasBlossom(ctx, 96, 72, 16);
  drawCanvasBlossom(ctx, 66, 115, 12);
  drawCanvasBlossom(ctx, 178, 115, 13);

  const buds = [
    { x: 132, y: 54, r: 4 },
    { x: 144, y: 61, r: 3 },
    { x: 50, y: 148, r: 3.5 },
    { x: 240, y: 66, r: 3.5 },
    { x: 274, y: 40, r: 3 },
  ];
  buds.forEach((b) => {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(175, 140, 74, 0.72)";
    ctx.fill();
  });

  ctx.restore();
}

function drawFourPointStarCanvas(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color = "#9E7B3B"
) {
  ctx.save();
  ctx.fillStyle = color;
  const inner = r * 0.3;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + inner, cy - inner);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx + inner, cy + inner);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - inner, cy + inner);
  ctx.lineTo(cx - r, cy);
  ctx.lineTo(cx - inner, cy - inner);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSmallHeartCanvas(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color = "#9E7B3B"
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.9);
  ctx.bezierCurveTo(-size * 1.4, -size * 0.1, -size * 0.75, -size * 1.15, 0, -size * 0.35);
  ctx.bezierCurveTo(size * 0.75, -size * 1.15, size * 1.4, -size * 0.1, 0, size * 0.9);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSwirlFlourishCanvas(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  y: number
) {
  ctx.save();
  ctx.strokeStyle = "#9E7B3B";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX - 230, y);
  ctx.lineTo(centerX - 38, y);
  ctx.moveTo(centerX + 38, y);
  ctx.lineTo(centerX + 230, y);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(centerX - 236, y, 5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(centerX + 236, y, 5, 0, Math.PI * 2);
  ctx.stroke();

  drawSmallHeartCanvas(ctx, centerX, y, 12, "#9E7B3B");
  ctx.restore();
}

function drawHeartDividerCanvas(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  y: number,
  halfWidth = 260
) {
  ctx.save();
  ctx.strokeStyle = "#B89858";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(centerX - halfWidth, y);
  ctx.lineTo(centerX - 34, y);
  ctx.moveTo(centerX + 34, y);
  ctx.lineTo(centerX + halfWidth, y);
  ctx.stroke();
  drawSmallHeartCanvas(ctx, centerX, y, 11, "#9E7B3B");
  ctx.restore();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fillStyle?: string,
  strokeStyle?: string,
  lineWidth = 2
) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

async function getBackdropCanvas(): Promise<HTMLCanvasElement | null> {
  if (typeof document === "undefined") return null;
  if (!cachedBackdropCanvasPromise) {
    cachedBackdropCanvasPromise = Promise.resolve().then(() => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = PAGE_W;
        canvas.height = PAGE_H;
        const ctx = canvas.getContext("2d");
        if (!ctx) return null;

        // Warm Ivory Parchment Base
        ctx.fillStyle = "#F9F4EA";
        ctx.fillRect(0, 0, PAGE_W, PAGE_H);

        // Soft ambient center champagne glow
        const centerGlow = ctx.createRadialGradient(
          PAGE_W / 2,
          PAGE_H / 2,
          50,
          PAGE_W / 2,
          PAGE_H / 2,
          800
        );
        centerGlow.addColorStop(0, "rgba(255, 252, 245, 0.72)");
        centerGlow.addColorStop(1, "rgba(244, 234, 214, 0.25)");
        ctx.fillStyle = centerGlow;
        ctx.fillRect(0, 0, PAGE_W, PAGE_H);

        // Subtle Islamic 8-point Star Geometric Lattice Watermark
        ctx.save();
        ctx.strokeStyle = "rgba(168, 131, 64, 0.055)";
        ctx.lineWidth = 1.3;
        const tile = 175;
        for (let gx = tile / 2; gx < PAGE_W; gx += tile) {
          for (let gy = tile / 2; gy < PAGE_H; gy += tile) {
            ctx.beginPath();
            ctx.arc(gx, gy, 32, 0, Math.PI * 2);
            ctx.stroke();

            ctx.beginPath();
            for (let k = 0; k < 8; k++) {
              const a = (k * Math.PI) / 4;
              const r = k % 2 === 0 ? 56 : 26;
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

        // Faint Islamic Mihrab Arch Watermark
        ctx.save();
        ctx.strokeStyle = "rgba(168, 131, 64, 0.085)";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(PAGE_W / 2, 175);
        ctx.bezierCurveTo(PAGE_W / 2 - 260, 305, PAGE_W / 2 - 425, 495, PAGE_W / 2 - 425, 755);
        ctx.lineTo(PAGE_W / 2 - 425, PAGE_H - 210);
        ctx.lineTo(PAGE_W / 2 + 425, PAGE_H - 210);
        ctx.lineTo(PAGE_W / 2 + 425, 755);
        ctx.bezierCurveTo(PAGE_W / 2 + 425, 495, PAGE_W / 2 + 260, 305, PAGE_W / 2, 175);
        ctx.stroke();

        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(PAGE_W / 2, 208);
        ctx.bezierCurveTo(PAGE_W / 2 - 230, 330, PAGE_W / 2 - 390, 508, PAGE_W / 2 - 390, 755);
        ctx.lineTo(PAGE_W / 2 - 390, PAGE_H - 240);
        ctx.lineTo(PAGE_W / 2 + 390, PAGE_H - 240);
        ctx.lineTo(PAGE_W / 2 + 390, 755);
        ctx.bezierCurveTo(PAGE_W / 2 + 390, 508, PAGE_W / 2 + 230, 330, PAGE_W / 2, 208);
        ctx.stroke();
        ctx.restore();

        // 4-Corner Rich Botanical Sprays
        drawCanvasBotanicalCorner(ctx, PAGE_W, PAGE_H, "tl");
        drawCanvasBotanicalCorner(ctx, PAGE_W, PAGE_H, "tr");
        drawCanvasBotanicalCorner(ctx, PAGE_W, PAGE_H, "bl");
        drawCanvasBotanicalCorner(ctx, PAGE_W, PAGE_H, "br");

        // Double Champagne Gold Hairline Frame
        ctx.strokeStyle = "#B89858";
        ctx.lineWidth = 3.2;
        ctx.strokeRect(62, 62, PAGE_W - 124, PAGE_H - 124);

        ctx.strokeStyle = "#D0B682";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(77, 77, PAGE_W - 154, PAGE_H - 154);

        drawFourPointStarCanvas(ctx, 77, 77, 9);
        drawFourPointStarCanvas(ctx, PAGE_W - 77, 77, 9);
        drawFourPointStarCanvas(ctx, 77, PAGE_H - 77, 9);
        drawFourPointStarCanvas(ctx, PAGE_W - 77, PAGE_H - 77, 9);

        ctx.fillStyle = "#F9F4EA";
        ctx.fillRect(PAGE_W / 2 - 35, 50, 70, 35);
        drawFourPointStarCanvas(ctx, PAGE_W / 2, 68, 16);

        return canvas;
      } catch {
        return null;
      }
    });
  }
  return cachedBackdropCanvasPromise;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const words = trimmed.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      if (ctx.measureText(word).width <= maxWidth) {
        current = word;
      } else {
        let chunk = "";
        for (const ch of word) {
          if (ctx.measureText(chunk + ch).width <= maxWidth) {
            chunk += ch;
          } else {
            if (chunk) lines.push(chunk);
            chunk = ch;
          }
        }
        current = chunk;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawCenteredLines(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  startY: number,
  lineHeight: number
): number {
  let y = startY;
  for (const line of lines) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }
  return y;
}

function createPageCanvas(backdrop: HTMLCanvasElement | null): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
} {
  const canvas = document.createElement("canvas");
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext("2d")!;
  if (backdrop) {
    ctx.drawImage(backdrop, 0, 0);
  } else {
    ctx.fillStyle = "#F9F4EA";
    ctx.fillRect(0, 0, PAGE_W, PAGE_H);
  }
  return { canvas, ctx };
}

function renderPage1(
  backdrop: HTMLCanvasElement | null,
  fonts: ResolvedFonts,
  coupleAsset: CachedCoupleAsset | null,
  wedding: WeddingDetails,
  guest: GuestInviteInput,
  addressedGuest: string,
  boubhatEvent: WeddingEvent | undefined
): string {
  const { canvas, ctx } = createPageCanvas(backdrop);
  const centerX = PAGE_W / 2;

  ctx.textBaseline = "top";
  let y = 112;

  // Arabic Bismillah
  ctx.save();
  ctx.direction = "rtl";
  ctx.textAlign = "center";
  ctx.fillStyle = "#8C6A2E";
  ctx.font = `700 44px ${fonts.arabic}`;
  ctx.fillText(wedding.arabicBismillah, centerX, y);
  ctx.restore();
  y += 66;

  // Assalamu Alaikum & Quranic Verse
  ctx.textAlign = "center";
  ctx.fillStyle = "#5B4A32";
  ctx.font = `600 22px ${fonts.sans}`;
  ctx.fillText("আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহ", centerX, y);
  y += 34;

  ctx.fillStyle = "#7B6648";
  ctx.font = `500 22px ${fonts.display}`;
  const verseLines = wrapCanvasText(ctx, wedding.quranicVerse, 980);
  y = drawCenteredLines(ctx, verseLines, centerX, y, 30) + 14;

  // Decorative Invite Line
  ctx.fillStyle = "#5B4A32";
  ctx.font = `600 19px ${fonts.sans}`;
  ctx.fillText("সাদর আমন্ত্রণ", centerX, y);
  ctx.strokeStyle = "#B89858";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(centerX - 360, y + 10);
  ctx.lineTo(centerX - 110, y + 10);
  ctx.moveTo(centerX + 110, y + 10);
  ctx.lineTo(centerX + 360, y + 10);
  ctx.stroke();
  y += 38;

  // Calligraphic Headline
  ctx.fillStyle = "#8C6A2E";
  ctx.font = `400 54px ${fonts.script}`;
  ctx.fillText("শুভ বিবাহের সাদর আমন্ত্রণ", centerX, y);
  y += 72;

  // Couple Illustration (with circular/arched clean crop)
  if (coupleAsset) {
    const imgH = 310;
    const imgW = imgH * coupleAsset.aspectRatio;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(centerX - imgW / 2, y, imgW, imgH, 22);
    ctx.clip();
    ctx.globalCompositeOperation = "multiply";
    ctx.drawImage(coupleAsset.img, centerX - imgW / 2, y, imgW, imgH);
    ctx.restore();
    y += imgH + 22;
  } else {
    y += 30;
  }

  // Couple Headline
  const coupleLine = `${wedding.groom.fullName}  শুভ পরিণয়  ${wedding.bride.fullName}`;
  ctx.fillStyle = "#8C6A2E";
  ctx.font = `400 50px ${fonts.script}`;
  if (ctx.measureText(coupleLine).width > 980) {
    ctx.font = `400 42px ${fonts.script}`;
  }
  ctx.fillText(coupleLine, centerX, y);
  y += 62;

  drawSwirlFlourishCanvas(ctx, centerX, y);
  y += 34;

  // Highlighted Personalized Guest Invitation Card
  ctx.font = `700 34px ${fonts.display}`;
  const guestNameLines = wrapCanvasText(ctx, addressedGuest, 840);
  const hasCity = guest.guestCity.trim().length > 0;
  const boxHeight = 64 + guestNameLines.length * 44 + (hasCity ? 34 : 0);

  drawRoundedRect(ctx, 140, y, PAGE_W - 280, boxHeight, 18, "#FEFBF5", "#A88340", 2.5);
  drawRoundedRect(ctx, 150, y + 10, PAGE_W - 300, boxHeight - 20, 12, undefined, "#DAC394", 1.2);

  ctx.fillStyle = "#8C6A2E";
  ctx.font = `700 18px ${fonts.sans}`;
  ctx.fillText("সাদর আমন্ত্রণ জ্ঞাপনে", centerX, y + 24);

  ctx.fillStyle = "#4A3B28";
  ctx.font = `700 34px ${fonts.display}`;
  const afterGuestY = drawCenteredLines(ctx, guestNameLines, centerX, y + 54, 44);

  if (hasCity) {
    ctx.fillStyle = "#7B6648";
    ctx.font = `400 22px ${fonts.sans}`;
    ctx.fillText(guest.guestCity.trim(), centerX, afterGuestY + 2);
  }

  y += boxHeight + 30;

  // Tagline
  ctx.fillStyle = "#5B4A32";
  ctx.font = `500 21px ${fonts.display}`;
  const taglineLines = wrapCanvasText(ctx, wedding.tagline, 940);
  y = drawCenteredLines(ctx, taglineLines, centerX, y, 30) + 26;

  // 3-Column Date & Venue Card
  const stripX = 118;
  const stripW = PAGE_W - 236;
  const colW = stripW / 3;
  const col1Center = stripX + colW * 0.5;
  const col2Center = stripX + colW * 1.5;
  const col3Center = stripX + colW * 2.5;

  ctx.font = `600 20px ${fonts.display}`;
  const marDateLines = wrapCanvasText(ctx, wedding.weddingDateDisplay, colW - 36);
  const venueSummaryLines = wrapCanvasText(ctx, wedding.venueName, colW - 36);
  const bouDateLines = wrapCanvasText(
    ctx,
    boubhatEvent ? boubhatEvent.date : "সোমবার, ২১শে ডিসেম্বর ২০২৬",
    colW - 36
  );
  const maxMiddleLines = Math.max(
    marDateLines.length,
    venueSummaryLines.length,
    bouDateLines.length
  );
  const stripH = 74 + maxMiddleLines * 28 + 38;

  drawRoundedRect(ctx, stripX, y, stripW, stripH, 14, "#FEFBF5", "#A88340", 2);

  ctx.strokeStyle = "#D6C29A";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(stripX + colW, y + 20);
  ctx.lineTo(stripX + colW, y + stripH - 20);
  ctx.moveTo(stripX + colW * 2, y + 20);
  ctx.lineTo(stripX + colW * 2, y + stripH - 20);
  ctx.stroke();

  ctx.fillStyle = "#8C6A2E";
  ctx.font = `700 17px ${fonts.sans}`;
  ctx.fillText("শুভ বিবাহের দিন", col1Center, y + 22);
  ctx.fillText("বরের বাসভবন", col2Center, y + 22);
  ctx.fillText("প্রীতিভোজ / বৌভাত", col3Center, y + 22);

  ctx.fillStyle = "#4A3B28";
  ctx.font = `600 20px ${fonts.display}`;
  drawCenteredLines(ctx, marDateLines, col1Center, y + 58, 28);
  drawCenteredLines(ctx, venueSummaryLines, col2Center, y + 58, 28);
  drawCenteredLines(ctx, bouDateLines, col3Center, y + 58, 28);

  const subY = y + 62 + maxMiddleLines * 28;
  ctx.fillStyle = "#7B6648";
  ctx.font = `400 17px ${fonts.sans}`;
  ctx.fillText("০৪ পৌষ ১৪৩৩ (বঙ্গাব্দ)", col1Center, subY);
  ctx.fillText(`ডাকঘর: ${wedding.groom.postOffice}, ${wedding.groom.policeStation}`, col2Center, subY);
  ctx.fillText(
    boubhatEvent ? boubhatEvent.banglaDate : "০৫ পৌষ ১৪৩৩ (বঙ্গাব্দ)",
    col3Center,
    subY
  );

  // Page 1 Footer
  ctx.fillStyle = "#7B6648";
  ctx.font = `400 17px ${fonts.sans}`;
  ctx.fillText(
    "পৃষ্ঠা ১ / ২  •  পরিবারবর্গের বিবরণ, অনুষ্ঠানসূচি ও যাতায়াতের পথনির্দেশ দেখতে পরবর্তী পৃষ্ঠা দেখুন",
    centerX,
    PAGE_H - 118
  );

  return canvas.toDataURL("image/jpeg", 0.92);
}

function renderPage2(
  backdrop: HTMLCanvasElement | null,
  fonts: ResolvedFonts,
  wedding: WeddingDetails,
  guest: GuestInviteInput,
  selectedEvents: WeddingEvent[]
): string {
  const { canvas, ctx } = createPageCanvas(backdrop);
  const centerX = PAGE_W / 2;

  ctx.textBaseline = "top";
  ctx.textAlign = "center";
  let y2 = 112;

  // Eyebrow
  ctx.fillStyle = "#8C6A2E";
  ctx.font = `700 19px ${fonts.sans}`;
  ctx.fillText("ইনশাআল্লাহ  •  অনুষ্ঠানসূচি ও পারিবারিক পরিচিতি", centerX, y2);
  y2 += 36;

  // Couple Headline
  ctx.fillStyle = "#8C6A2E";
  ctx.font = `400 44px ${fonts.script}`;
  ctx.fillText(`${wedding.groom.fullName}  শুভ পরিণয়  ${wedding.bride.fullName}`, centerX, y2);
  y2 += 56;

  drawSwirlFlourishCanvas(ctx, centerX, y2);
  y2 += 30;

  // Quranic Surah Ar-Rum (30:21) Dua Card
  ctx.font = `500 20px ${fonts.display}`;
  const quranLines = wrapCanvasText(ctx, wedding.coupleStory, 940);
  ctx.font = `400 17px ${fonts.sans}`;
  const blessingLines = wrapCanvasText(ctx, wedding.blessingLine, 940);
  const quranBoxH = 38 + quranLines.length * 28 + blessingLines.length * 24 + 14;

  drawRoundedRect(ctx, 118, y2, PAGE_W - 236, quranBoxH, 14, "#FEFBF5", "#B89858", 1.8);

  ctx.fillStyle = "#4A3B28";
  ctx.font = `500 20px ${fonts.display}`;
  const afterQuranY = drawCenteredLines(ctx, quranLines, centerX, y2 + 22, 28);

  ctx.fillStyle = "#7B6648";
  ctx.font = `400 17px ${fonts.sans}`;
  drawCenteredLines(ctx, blessingLines, centerX, afterQuranY + 8, 24);

  y2 += quranBoxH + 28;

  // Groom & Bride Full Detailed Cards
  ctx.fillStyle = "#8C6A2E";
  ctx.font = `700 18px ${fonts.sans}`;
  ctx.fillText("বর ও কনে পরিচিতি", centerX, y2);
  y2 += 30;

  const cardW = 486;
  const leftCardX = 118;
  const rightCardX = PAGE_W - 118 - cardW;
  const cardH = 262;

  drawRoundedRect(ctx, leftCardX, y2, cardW, cardH, 14, "#FEFBF5", "#A88340", 2);
  drawRoundedRect(ctx, rightCardX, y2, cardW, cardH, 14, "#FEFBF5", "#A88340", 2);

  const drawPersonCard = (x: number, badge: string, person: WeddingDetails["groom"]) => {
    ctx.textAlign = "left";
    ctx.fillStyle = "#8C6A2E";
    ctx.font = `700 16px ${fonts.sans}`;
    ctx.fillText(badge, x + 28, y2 + 22);

    ctx.fillStyle = "#4A3B28";
    ctx.font = `700 30px ${fonts.display}`;
    ctx.fillText(person.fullName, x + 28, y2 + 50);

    ctx.fillStyle = "#5B4A32";
    ctx.font = `400 19px ${fonts.sans}`;
    const careLines = wrapCanvasText(ctx, `যত্নে: ${person.careOf}`, cardW - 56);
    ctx.fillText(careLines[0] ?? "", x + 28, y2 + 90);

    ctx.strokeStyle = "#DAC8A5";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x + 28, y2 + 124);
    ctx.lineTo(x + cardW - 28, y2 + 124);
    ctx.stroke();

    ctx.fillStyle = "#4A3B28";
    ctx.font = `400 18px ${fonts.sans}`;
    ctx.fillText(`গ্রাম: ${person.village}`, x + 28, y2 + 140);
    ctx.fillText(`ডাকঘর: ${person.postOffice}   •   থানা: ${person.policeStation}`, x + 28, y2 + 172);
    ctx.fillText(`জেলা: ${person.district}`, x + 28, y2 + 204);
    ctx.font = `700 18px ${fonts.sans}`;
    ctx.fillText(`পিন: ${person.pin}`, x + 28, y2 + 234);
  };

  drawPersonCard(leftCardX, "পাত্র (বর)", wedding.groom);
  drawPersonCard(rightCardX, "পাত্রী (কনে)", wedding.bride);

  ctx.textAlign = "center";
  y2 += cardH + 28;

  // Detailed Ceremonies Section
  if (selectedEvents.length > 0) {
    ctx.fillStyle = "#8C6A2E";
    ctx.font = `700 18px ${fonts.sans}`;
    ctx.fillText("বিবাহের মাঙ্গলিক অনুষ্ঠানসূচি", centerX, y2);
    y2 += 30;

    const rowHeight = 110;
    const scheduleHeight = selectedEvents.length * rowHeight + 20;
    drawRoundedRect(ctx, 118, y2, PAGE_W - 236, scheduleHeight, 14, "#FEFBF5", "#A88340", 2);

    let rowY = y2 + 22;
    selectedEvents.forEach((ev, idx) => {
      ctx.textAlign = "left";
      ctx.fillStyle = "#4A3B28";
      ctx.font = `700 23px ${fonts.display}`;
      ctx.fillText(`${idx + 1}. ${ev.title}`, 148, rowY);

      ctx.fillStyle = "#7B6648";
      ctx.font = `400 18px ${fonts.sans}`;
      ctx.fillText(ev.subtitle, 148, rowY + 32);

      ctx.textAlign = "right";
      ctx.fillStyle = "#8C6A2E";
      ctx.font = `700 18px ${fonts.sans}`;
      ctx.fillText(ev.date, PAGE_W - 148, rowY + 2);

      ctx.font = `500 17px ${fonts.sans}`;
      ctx.fillText(ev.banglaDate, PAGE_W - 148, rowY + 30);

      ctx.textAlign = "left";
      ctx.fillStyle = "#4A3B28";
      ctx.font = `400 18px ${fonts.sans}`;
      const tvLines = wrapCanvasText(ctx, `সময়: ${ev.time}   •   স্থান: ${ev.venue}`, 940);
      ctx.fillText(tvLines[0] ?? "", 148, rowY + 64);

      if (idx < selectedEvents.length - 1) {
        ctx.strokeStyle = "#E1D2B4";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(148, rowY + 96);
        ctx.lineTo(PAGE_W - 148, rowY + 96);
        ctx.stroke();
      }
      rowY += rowHeight;
    });

    ctx.textAlign = "center";
    y2 += scheduleHeight + 28;
  }

  // Groom's Residence & Toto Route Guide
  ctx.fillStyle = "#8C6A2E";
  ctx.font = `700 18px ${fonts.sans}`;
  ctx.fillText("বরের বাসভবন ও যাতায়াতের পথনির্দেশ", centerX, y2);
  y2 += 30;

  const boxInnerMaxWidth = PAGE_W - 296;
  ctx.font = `600 19px ${fonts.display}`;
  const addrLines = wrapCanvasText(ctx, wedding.venueAddress, boxInnerMaxWidth);

  ctx.font = `400 18px ${fonts.sans}`;
  const wrappedDirections = wedding.directions.map((dir) =>
    wrapCanvasText(ctx, `•  ${dir}`, boxInnerMaxWidth)
  );
  const totalDirLines = wrappedDirections.reduce((acc, lines) => acc + lines.length, 0);
  const dirBoxH = 38 + addrLines.length * 28 + totalDirLines * 26 + 14;

  drawRoundedRect(ctx, 118, y2, PAGE_W - 236, dirBoxH, 14, "#FEFBF5", "#A88340", 2);

  ctx.textAlign = "left";
  ctx.fillStyle = "#4A3B28";
  ctx.font = `600 19px ${fonts.display}`;
  let dirY = y2 + 20;
  for (const line of addrLines) {
    ctx.fillText(line, 148, dirY);
    dirY += 28;
  }

  dirY += 8;
  ctx.fillStyle = "#5B4A32";
  ctx.font = `400 18px ${fonts.sans}`;
  for (const lines of wrappedDirections) {
    for (const line of lines) {
      ctx.fillText(line, 148, dirY);
      dirY += 26;
    }
  }

  ctx.textAlign = "center";
  y2 += dirBoxH + 24;

  // Personal Note / Dua
  const noteText = guest.personalNote.trim() || wedding.defaultInviteNote;
  ctx.fillStyle = "#5B4A32";
  ctx.font = `500 19px ${fonts.display}`;
  const noteLines = wrapCanvasText(ctx, `"${noteText}"`, 940);
  const afterNoteY = drawCenteredLines(ctx, noteLines, centerX, y2, 26);

  // Bottom Inviting Families & Closing Blessing
  const footerY = Math.max(afterNoteY + 26, PAGE_H - 225);
  drawHeartDividerCanvas(ctx, centerX, footerY - 18, 270);

  ctx.fillStyle = "#8C6A2E";
  ctx.font = `700 17px ${fonts.sans}`;
  ctx.fillText("আন্তরিক শ্রদ্ধা ও দোয়া কামনায়", centerX, footerY);

  ctx.fillStyle = "#4A3B28";
  ctx.font = `400 18px ${fonts.sans}`;
  const familiesLine = wedding.rsvpContacts
    .map((c) => `${c.name} (${c.relation} • ${c.phone})`)
    .join("   |   ");
  const famLines = wrapCanvasText(ctx, familiesLine, 960);
  const afterFamY = drawCenteredLines(ctx, famLines, centerX, footerY + 28, 25);

  if (wedding.helpPhone?.trim()) {
    ctx.fillStyle = "#8C6A2E";
    ctx.font = `700 18px ${fonts.sans}`;
    ctx.fillText(`${wedding.helpLabel}: ${wedding.helpPhone}`, centerX, afterFamY + 4);
  }

  ctx.fillStyle = "#8C6A2E";
  ctx.font = `700 19px ${fonts.display}`;
  ctx.fillText("আপনাদের দোয়া ও সানুগ্রহ উপস্থিতিই আমাদের পরম পাওনা", centerX, PAGE_H - 116);

  return canvas.toDataURL("image/jpeg", 0.92);
}

function sanitizeFileName(name: string): string {
  const cleaned = name
    .trim()
    .replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, "")
    .replace(/\s+/g, "_");
  return cleaned || "সম্মানিত_অতিথি";
}

export async function generateInvitationPdf(
  wedding: WeddingDetails,
  guest: GuestInviteInput
): Promise<GeneratedPdfResult> {
  const [fonts, coupleAsset, backdrop] = await Promise.all([
    resolveAppFonts(),
    loadNikahCoupleAsset(),
    getBackdropCanvas(),
  ]);

  const rawName = guest.guestName.trim() || "সম্মানিত অতিথি ও পরিবার";
  const addressedGuest = guest.salutation.trim()
    ? `${guest.salutation.trim()} ${rawName}`
    : rawName;

  const selectedEvents: WeddingEvent[] =
    guest.selectedEventIds.length > 0
      ? wedding.events.filter((e) => guest.selectedEventIds.includes(e.id))
      : wedding.events;

  const boubhatEvent =
    wedding.events.find((e) => e.id === "boubhat") ?? wedding.events[wedding.events.length - 1];

  const page1DataUrl = renderPage1(
    backdrop,
    fonts,
    coupleAsset,
    wedding,
    guest,
    addressedGuest,
    boubhatEvent
  );
  const page2DataUrl = renderPage2(backdrop, fonts, wedding, guest, selectedEvents);

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  doc.addImage(page1DataUrl, "JPEG", 0, 0, pageWidth, pageHeight);
  doc.addPage("a4", "portrait");
  doc.addImage(page2DataUrl, "JPEG", 0, 0, pageWidth, pageHeight);

  const blob = doc.output("blob");
  const fileName = `বিবাহের_আমন্ত্রণপত্র_${sanitizeFileName(rawName)}.pdf`;
  const sizeKb = Math.max(1, Math.round(blob.size / 1024));

  return { blob, fileName, sizeKb };
}
