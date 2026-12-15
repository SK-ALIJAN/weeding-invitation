"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

type MotifKind = "crescent" | "rub-el-hizb" | "fanoos" | "star-mote";

interface TwinkleStar {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  speed: number;
  phase: number;
}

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
  ctx.beginPath();
  ctx.arc(0, 0, size, -Math.PI * 0.65, Math.PI * 0.65, false);
  ctx.arc(size * 0.38, 0, size * 0.78, Math.PI * 0.56, -Math.PI * 0.56, true);
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = Math.max(0.9, size * 0.08);
  ctx.stroke();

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

  ctx.beginPath();
  ctx.rect(-half, -half, side, side);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.rotate(Math.PI / 4);
  ctx.beginPath();
  ctx.rect(-half, -half, side, side);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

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

  // Lightweight soft halo without allocating a CanvasGradient every frame
  ctx.fillStyle = glowColor;
  ctx.beginPath();
  ctx.arc(0, h * 0.06, size * (0.68 + pulse * 0.14), 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = fillColor;
  ctx.lineWidth = Math.max(0.95, size * 0.08);
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.arc(0, -h * 0.56, size * 0.11, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-w * 0.55, -h * 0.28);
  ctx.quadraticCurveTo(0, -h * 0.56, w * 0.55, -h * 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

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

  ctx.beginPath();
  ctx.moveTo(0, -h * 0.28);
  ctx.lineTo(0, h * 0.38);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(0, h * 0.06, w * 0.18, h * 0.14, 0, 0, Math.PI * 2);
  ctx.fillStyle = strokeColor;
  ctx.fill();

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

export function SplashIslamicFall({
  opening = false,
  cardRef,
}: {
  opening?: boolean;
  cardRef?: React.RefObject<HTMLDivElement | null>;
}) {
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
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let cachedCardRect: DOMRect | null = cardRef?.current?.getBoundingClientRect() ?? null;

    const updateCardRect = () => {
      cachedCardRect = cardRef?.current?.getBoundingClientRect() ?? null;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateCardRect();
    };

    resize();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && cardRef?.current) {
      resizeObserver = new ResizeObserver(updateCardRect);
      resizeObserver.observe(cardRef.current);
    }

    // Subtle twinkling background stars (visible both around and gently behind the card box)
    const starCount = Math.min(55, Math.max(28, Math.floor((width * height) / 28000)));
    const stars: TwinkleStar[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.7 + Math.random() * 1.2,
      baseAlpha: 0.25 + Math.random() * 0.5,
      speed: 0.015 + Math.random() * 0.025,
      phase: Math.random() * Math.PI * 2,
    }));

    const pickKind = (idx: number): MotifKind => {
      const mod = idx % 10;
      if (mod === 0 || mod === 4) return "crescent";
      if (mod === 1 || mod === 5 || mod === 8) return "rub-el-hizb";
      if (mod === 2 || mod === 7) return "fanoos";
      return "star-mote";
    };

    const count = Math.min(14, Math.max(8, Math.floor((width * height) / 110000)));
    const motifs: FallingIslamicMotif[] = Array.from({ length: count }, (_, idx) => {
      const kind = pickKind(idx);
      const baseSize =
        kind === "fanoos"
          ? 12 + Math.random() * 6
          : kind === "crescent"
          ? 9 + Math.random() * 5
          : kind === "rub-el-hizb"
          ? 8 + Math.random() * 5
          : 4 + Math.random() * 3.5;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: baseSize,
        vy: 0.3 + Math.random() * 0.42,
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
        alpha: 0.55 + Math.random() * 0.4,
        kind,
        glowPhase: Math.random() * Math.PI * 2,
      };
    });

    let tick = 0;
    let rafId = 0;

    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Twinkling stars everywhere (dark mode only)
      if (isDark) {
        for (const s of stars) {
          const pulse = reducedMotion ? 0 : Math.sin(tick * s.speed + s.phase) * 0.25;
          const alpha = Math.max(0.1, Math.min(0.9, s.baseAlpha + pulse));
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(248, 226, 170, ${alpha})`;
          ctx.fill();
        }
      }

      // 2. Gently falling Islamic motifs strictly outside the invitation card box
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

        if (cachedCardRect) {
          const pad = m.size * 0.8;
          const insideCard =
            m.x >= cachedCardRect.left - pad &&
            m.x <= cachedCardRect.right + pad &&
            m.y >= cachedCardRect.top - pad &&
            m.y <= cachedCardRect.bottom + pad;
          if (insideCard) {
            continue;
          }
        }

        const pulse = 0.5 + 0.5 * Math.sin(m.glowPhase);
        const finalAlpha = m.alpha * (0.84 + 0.16 * pulse);

        const strokeColor = isDark
          ? `rgba(244, 214, 146, ${finalAlpha})`
          : `rgba(140, 106, 46, ${finalAlpha * 0.9})`;
        const fillColor = isDark
          ? `rgba(212, 175, 99, ${finalAlpha * 0.3})`
          : `rgba(190, 152, 82, ${finalAlpha * 0.25})`;
        const glowColor = isDark
          ? `rgba(255, 224, 150, ${finalAlpha * 0.16})`
          : `rgba(218, 178, 98, ${finalAlpha * 0.14})`;

        ctx.save();
        ctx.translate(m.x, m.y);
        if (m.kind === "fanoos") {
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
      resizeObserver?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDark, cardRef]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-[5] transition-opacity duration-500 ${
        opening ? "opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    />
  );
}
