"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

type MotifKind = "crescent" | "rub-el-hizb" | "fanoos" | "star-mote";

interface FallingIslamicMotif {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  rotation: number;
  vr: number;
  alpha: number;
  kind: MotifKind;
  glowPhase: number;
}

function drawCrescentWithStar(
  ctx: CanvasRenderingContext2D,
  size: number,
  strokeColor: string,
  fillColor: string
) {
  ctx.save();
  // Outer crescent moon
  ctx.beginPath();
  ctx.arc(0, 0, size, -Math.PI * 0.65, Math.PI * 0.65, false);
  ctx.arc(size * 0.38, 0, size * 0.78, Math.PI * 0.56, -Math.PI * 0.56, true);
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = Math.max(0.9, size * 0.08);
  ctx.stroke();

  // Tiny companion 5-point/4-point star nested in crescent curve
  const sx = size * 0.42;
  const sy = -size * 0.12;
  const sr = size * 0.28;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? sr : sr * 0.36;
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const px = sx + Math.cos(angle) * r;
    const py = sy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = strokeColor;
  ctx.fill();
  ctx.restore();
}

function drawRubElHizb(
  ctx: CanvasRenderingContext2D,
  size: number,
  strokeColor: string,
  fillColor: string
) {
  ctx.save();
  const side = size * 1.35;
  const half = side / 2;

  ctx.fillStyle = fillColor;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = Math.max(0.9, size * 0.085);

  // First square
  ctx.beginPath();
  ctx.rect(-half, -half, side, side);
  ctx.fill();
  ctx.stroke();

  // Second square rotated 45 deg
  ctx.save();
  ctx.rotate(Math.PI / 4);
  ctx.beginPath();
  ctx.rect(-half, -half, side, side);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Inner jewel dot
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
  ctx.fillStyle = strokeColor;
  ctx.fill();
  ctx.restore();
}

function drawFanoosLantern(
  ctx: CanvasRenderingContext2D,
  size: number,
  strokeColor: string,
  fillColor: string,
  glowColor: string,
  pulse: number
) {
  ctx.save();
  const w = size * 0.72;
  const h = size * 1.15;

  // Soft warm inner glow
  const glow = ctx.createRadialGradient(0, h * 0.08, 1, 0, h * 0.08, size * (0.95 + pulse * 0.2));
  glow.addColorStop(0, glowColor);
  glow.addColorStop(1, "rgba(232, 199, 123, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, h * 0.08, size * 1.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = fillColor;
  ctx.lineWidth = Math.max(0.95, size * 0.08);
  ctx.lineJoin = "round";

  // Top hanging ring & finial
  ctx.beginPath();
  ctx.arc(0, -h * 0.56, size * 0.11, 0, Math.PI * 2);
  ctx.stroke();

  // Dome cap
  ctx.beginPath();
  ctx.moveTo(-w * 0.55, -h * 0.28);
  ctx.quadraticCurveTo(0, -h * 0.56, w * 0.55, -h * 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Lantern body (tapered Islamic hexagon silhouette)
  ctx.beginPath();
  ctx.moveTo(-w * 0.55, -h * 0.28);
  ctx.lineTo(-w * 0.72, h * 0.04);
  ctx.lineTo(-w * 0.48, h * 0.38);
  ctx.lineTo(w * 0.48, h * 0.38);
  ctx.lineTo(w * 0.72, h * 0.04);
  ctx.lineTo(w * 0.55, -h * 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Vertical filigree rib
  ctx.beginPath();
  ctx.moveTo(0, -h * 0.28);
  ctx.lineTo(0, h * 0.38);
  ctx.stroke();

  // Inner flame / candle light
  ctx.beginPath();
  ctx.ellipse(0, h * 0.06, w * 0.18, h * 0.14, 0, 0, Math.PI * 2);
  ctx.fillStyle = strokeColor;
  ctx.fill();

  // Bottom tassel finial
  ctx.beginPath();
  ctx.moveTo(-w * 0.28, h * 0.38);
  ctx.lineTo(0, h * 0.54);
  ctx.lineTo(w * 0.28, h * 0.38);
  ctx.stroke();

  ctx.restore();
}

function drawFourPointMote(
  ctx: CanvasRenderingContext2D,
  size: number,
  color: string
) {
  ctx.save();
  ctx.fillStyle = color;
  const inner = size * 0.26;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(inner * 0.35, -inner * 0.35, size, 0);
  ctx.quadraticCurveTo(inner * 0.35, inner * 0.35, 0, size);
  ctx.quadraticCurveTo(-inner * 0.35, inner * 0.35, -size, 0);
  ctx.quadraticCurveTo(-inner * 0.35, -inner * 0.35, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function SplashIslamicFall({ opening = false }: { opening?: boolean }) {
  const { isDark } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const pickKind = (idx: number): MotifKind => {
      const mod = idx % 10;
      if (mod === 0 || mod === 4) return "crescent";
      if (mod === 1 || mod === 5 || mod === 8) return "rub-el-hizb";
      if (mod === 2 || mod === 7) return "fanoos";
      return "star-mote";
    };

    const count = Math.min(44, Math.max(24, Math.floor((width * height) / 34000)));
    const motifs: FallingIslamicMotif[] = Array.from({ length: count }, (_, idx) => {
      const kind = pickKind(idx);
      const baseSize =
        kind === "fanoos"
          ? 12 + Math.random() * 8
          : kind === "crescent"
          ? 9 + Math.random() * 7
          : kind === "rub-el-hizb"
          ? 8 + Math.random() * 6
          : 4 + Math.random() * 4.5;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: baseSize,
        vy: 0.42 + Math.random() * 0.65,
        vx: -0.15 + Math.random() * 0.3,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.016,
        swayAmp: 0.25 + Math.random() * 0.45,
        rotation: kind === "fanoos" ? 0 : Math.random() * Math.PI * 2,
        vr:
          kind === "fanoos"
            ? 0
            : kind === "crescent"
            ? (Math.random() - 0.5) * 0.008
            : (Math.random() - 0.5) * 0.014,
        alpha: 0.48 + Math.random() * 0.42,
        kind,
        glowPhase: Math.random() * Math.PI * 2,
      };
    });

    let tick = 0;
    let rafId = 0;

    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Soften alpha subtly over the center card region so text stays ultra-legible,
      // while glowing brightly across the open margins and curtains.
      const cardHalfW = Math.min(288, width * 0.44);
      const cardHalfH = Math.min(310, height * 0.4);
      const cx = width / 2;
      const cy = height / 2;

      for (const m of motifs) {
        if (!reducedMotion) {
          m.swayPhase += m.swaySpeed;
          m.glowPhase += 0.04;
          m.y += m.vy;
          m.x += m.vx + Math.sin(m.swayPhase) * m.swayAmp;
          m.rotation += m.vr;

          if (m.y > height + 36) {
            m.y = -32;
            m.x = Math.random() * width;
          }
          if (m.x < -36) m.x = width + 30;
          if (m.x > width + 36) m.x = -30;
        }

        const nx = Math.abs(m.x - cx) / Math.max(1, cardHalfW);
        const ny = Math.abs(m.y - cy) / Math.max(1, cardHalfH);
        const insideCard = nx < 0.92 && ny < 0.92;
        const zoneScale = insideCard ? 0.24 : 1;
        const pulse = 0.5 + 0.5 * Math.sin(m.glowPhase);
        const finalAlpha = m.alpha * zoneScale * (0.82 + 0.18 * pulse);

        const strokeColor = isDark
          ? `rgba(244, 214, 146, ${finalAlpha})`
          : `rgba(140, 106, 46, ${finalAlpha * 0.9})`;
        const fillColor = isDark
          ? `rgba(212, 175, 99, ${finalAlpha * 0.28})`
          : `rgba(190, 152, 82, ${finalAlpha * 0.24})`;
        const glowColor = isDark
          ? `rgba(255, 224, 150, ${finalAlpha * 0.45})`
          : `rgba(218, 178, 98, ${finalAlpha * 0.35})`;

        ctx.save();
        ctx.translate(m.x, m.y);
        if (m.kind === "fanoos") {
          // Gentle pendulum sway for lanterns
          ctx.rotate(Math.sin(m.swayPhase) * 0.08);
          drawFanoosLantern(ctx, m.size, strokeColor, fillColor, glowColor, pulse);
        } else {
          ctx.rotate(m.rotation);
          if (m.kind === "crescent") {
            drawCrescentWithStar(ctx, m.size, strokeColor, fillColor);
          } else if (m.kind === "rub-el-hizb") {
            drawRubElHizb(ctx, m.size, strokeColor, fillColor);
          } else {
            drawFourPointMote(ctx, m.size, strokeColor);
          }
        }
        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    if (reducedMotion) {
      draw();
    } else {
      rafId = window.requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-[15] transition-opacity duration-500 ${
        opening ? "opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    />
  );
}
