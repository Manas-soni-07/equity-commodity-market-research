"use client";

import React, { useEffect, useRef } from "react";

export default function BackgroundGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Particle nodes representing market data ticks
    const particlesCount = Math.min(Math.floor((width * height) / 25000), 45);
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      pulseSpeed: number;
      color: string;
    }> = [];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.4 + 0.1,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        color: Math.random() > 0.3 ? "#d4af37" : "#38bdf8",
      });
    }

    // Candlestick ghost silhouettes in background
    const candles: Array<{
      x: number;
      y: number;
      w: number;
      h: number;
      wickTop: number;
      wickBottom: number;
      isBullish: boolean;
      alpha: number;
      speed: number;
    }> = [];

    const candleCount = 14;
    for (let i = 0; i < candleCount; i++) {
      const isBull = Math.random() > 0.4;
      const h = Math.random() * 40 + 15;
      candles.push({
        x: (width / candleCount) * i + (Math.random() * 20 - 10),
        y: height * 0.4 + Math.sin(i * 0.6) * 120 + (Math.random() * 60 - 30),
        w: 6,
        h,
        wickTop: Math.random() * 25 + 10,
        wickBottom: Math.random() * 25 + 10,
        isBullish: isBull,
        alpha: 0.04 + Math.random() * 0.05,
        speed: 0.1 + Math.random() * 0.15,
      });
    }

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle financial grid lines
      ctx.lineWidth = 0.5;
      const gridSize = 48;

      ctx.strokeStyle = "rgba(212, 175, 55, 0.025)";
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(30, 58, 138, 0.04)";
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Draw candlestick silhouettes
      candles.forEach((c) => {
        c.y += Math.sin(time + c.x) * 0.15;
        const color = c.isBullish ? "rgba(16, 185, 129," : "rgba(212, 175, 55,";
        
        ctx.strokeStyle = `${color} ${c.alpha * 0.8})`;
        ctx.lineWidth = 1;
        // Upper wick
        ctx.beginPath();
        ctx.moveTo(c.x + c.w / 2, c.y - c.wickTop);
        ctx.lineTo(c.x + c.w / 2, c.y);
        ctx.stroke();

        // Lower wick
        ctx.beginPath();
        ctx.moveTo(c.x + c.w / 2, c.y + c.h);
        ctx.lineTo(c.x + c.w / 2, c.y + c.h + c.wickBottom);
        ctx.stroke();

        // Body
        ctx.fillStyle = `${color} ${c.alpha})`;
        ctx.fillRect(c.x, c.y, c.w, c.h);
      });

      // 3. Draw flowing gold market trend line
      ctx.beginPath();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(212, 175, 55, 0.09)";
      for (let x = 0; x < width; x += 15) {
        const y = height * 0.55 + Math.sin(x * 0.003 + time * 0.5) * 80 + Math.cos(x * 0.008) * 40;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 4. Draw moving data particles & connection web
      particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const currentAlpha = p.alpha + Math.sin(time * 2 + index) * 0.08;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color === "#d4af37" 
          ? `rgba(212, 175, 55, ${Math.max(0.05, currentAlpha)})`
          : `rgba(56, 189, 248, ${Math.max(0.05, currentAlpha * 0.8)})`;
        ctx.fill();

        // Connect nearby points
        for (let j = index + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(212, 175, 55, ${(1 - dist / 130) * 0.04})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Deep Navy Radial Backdrops */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] bg-gradient-to-b from-[#1e3a8a]/20 via-[#0b1b3d]/15 to-transparent blur-[140px] rounded-full" />
      <div className="absolute top-[35%] -left-40 w-[600px] h-[600px] bg-[#d4af37]/5 blur-[160px] rounded-full" />
      <div className="absolute top-[65%] -right-40 w-[700px] h-[700px] bg-[#172554]/25 blur-[160px] rounded-full" />

      {/* HTML Canvas Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-90" />
      
      {/* Scanline Vignette */}
      <div className="absolute inset-0 bg-radial-vignette opacity-40" />
    </div>
  );
}
