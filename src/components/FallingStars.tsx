"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

interface TwinkleStar {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  speed: number;
  phase: number;
  tint: string;
}

interface DriftingStar {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  alpha: number;
  swayPhase: number;
  swaySpeed: number;
  isFourPoint: boolean;
  tint: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  width: number;
}

const STAR_TINTS = [
  "255, 248, 225", // warm ivory
  "238, 203, 128", // champagne gold
  "219, 178, 98",  // antique gold
  "245, 247, 255", // starlight white
];

function drawFourPointSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fillStyle: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = fillStyle;
  ctx.beginPath();
  const inner = r * 0.24;
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(inner * 0.4, -inner * 0.4, r, 0);
  ctx.quadraticCurveTo(inner * 0.4, inner * 0.4, 0, r);
  ctx.quadraticCurveTo(-inner * 0.4, inner * 0.4, -r, 0);
  ctx.quadraticCurveTo(-inner * 0.4, -inner * 0.4, 0, -r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function FallingStars({ className = "z-[1]" }: { className?: string }) {
  const { isDark } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isDark) return;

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

    const twinkleCount = Math.min(70, Math.max(35, Math.floor((width * height) / 24000)));
    const driftingCount = Math.min(16, Math.max(8, Math.floor((width * height) / 90000)));

    const twinkles: TwinkleStar[] = Array.from({ length: twinkleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.6 + Math.random() * 1.4,
      baseAlpha: 0.22 + Math.random() * 0.55,
      speed: 0.008 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      tint: STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)],
    }));

    const drifting: DriftingStar[] = Array.from({ length: driftingCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 1.5 + Math.random() * 2.8,
      vy: 0.28 + Math.random() * 0.55,
      vx: -0.14 + Math.random() * 0.28,
      alpha: 0.35 + Math.random() * 0.5,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.012 + Math.random() * 0.02,
      isFourPoint: Math.random() > 0.35,
      tint: STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)],
    }));

    const shootingStars: ShootingStar[] = [];
    let nextShootDelay = 80;
    let tick = 0;
    let rafId = 0;

    const spawnShootingStar = () => {
      const fromRight = Math.random() > 0.3;
      const startX = fromRight
        ? width * (0.25 + Math.random() * 0.75)
        : width * (0.05 + Math.random() * 0.55);
      const startY = -20 + Math.random() * (height * 0.35);
      const speed = 7 + Math.random() * 5;
      const angle = fromRight ? Math.PI * 0.72 + Math.random() * 0.14 : Math.PI * 0.24 + Math.random() * 0.14;

      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 85 + Math.random() * 85,
        life: 0,
        maxLife: 46 + Math.floor(Math.random() * 24),
        width: 1.4 + Math.random() * 1.1,
      });
    };

    const drawFrame = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Twinkling background stars
      for (const s of twinkles) {
        const pulse = reducedMotion ? 0 : Math.sin(tick * s.speed + s.phase) * 0.28;
        const alpha = Math.max(0.08, Math.min(0.95, s.baseAlpha + pulse));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${alpha})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        // 2. Gently falling golden & ivory starlight particles
        for (const d of drifting) {
          d.swayPhase += d.swaySpeed;
          d.y += d.vy;
          d.x += d.vx + Math.sin(d.swayPhase) * 0.22;

          if (d.y > height + 16) {
            d.y = -12;
            d.x = Math.random() * width;
          }
          if (d.x < -16) d.x = width + 12;
          if (d.x > width + 16) d.x = -12;

          const shimmer = 0.65 + 0.35 * Math.sin(d.swayPhase * 1.6);
          const a = d.alpha * shimmer;
          const color = `rgba(${d.tint}, ${a})`;

          if (d.isFourPoint) {
            drawFourPointSparkle(ctx, d.x, d.y, d.size * 1.45, color);
          } else {
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.size * 0.55, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
          }
        }

        // 3. Shooting / falling meteor stars
        nextShootDelay -= 1;
        if (nextShootDelay <= 0) {
          spawnShootingStar();
          nextShootDelay = 140 + Math.floor(Math.random() * 140);
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const st = shootingStars[i];
          st.life += 1;
          st.x += st.vx;
          st.y += st.vy;

          const progress = st.life / st.maxLife;
          const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
          const alpha = Math.max(0, fade);

          const mag = Math.hypot(st.vx, st.vy) || 1;
          const tailX = st.x - (st.vx / mag) * st.length;
          const tailY = st.y - (st.vy / mag) * st.length;

          const grad = ctx.createLinearGradient(tailX, tailY, st.x, st.y);
          grad.addColorStop(0, "rgba(232, 199, 123, 0)");
          grad.addColorStop(0.55, `rgba(232, 199, 123, ${alpha * 0.45})`);
          grad.addColorStop(1, `rgba(255, 250, 232, ${alpha * 0.95})`);

          ctx.save();
          ctx.strokeStyle = grad;
          ctx.lineWidth = st.width;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(st.x, st.y);
          ctx.stroke();

          // Glowing star head
          drawFourPointSparkle(
            ctx,
            st.x,
            st.y,
            st.width * 2.5,
            `rgba(255, 250, 232, ${alpha})`
          );
          ctx.restore();

          if (st.life >= st.maxLife) {
            shootingStars.splice(i, 1);
          }
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (reducedMotion) {
      drawFrame();
    } else {
      // Spawn one early shooting star so the effect is noticeable right away
      spawnShootingStar();
      rafId = window.requestAnimationFrame(drawFrame);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  if (!isDark) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 ${className}`}
      aria-hidden="true"
    />
  );
}
