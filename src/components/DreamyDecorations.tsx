"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function BowSvg({ className = "w-8 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 42" fill="none" className={className} aria-hidden="true">
      <path
        d="M31.5 21C24 10 11 5 6 12C1.5 18.5 9 28 24 23.5"
        fill="#FFD6E5"
        stroke="#E98BAF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M32.5 21C40 10 53 5 58 12C62.5 18.5 55 28 40 23.5"
        fill="#FFD6E5"
        stroke="#E98BAF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M27 24L17 39L24.5 35.5L29 39.5L31 24.5"
        fill="#F8BFD4"
        stroke="#E98BAF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M37 24L47 39L39.5 35.5L35 39.5L33 24.5"
        fill="#F8BFD4"
        stroke="#E98BAF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect
        x="26.5"
        y="16.5"
        width="11"
        height="10"
        rx="5"
        fill="#FFF0F5"
        stroke="#E98BAF"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function ButterflySvg({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <g className="animate-wing-flutter">
        <path
          d="M31 31C23 15 6 11 8 26C9.5 36 21 36 30 34"
          fill="#FFD6E5"
          fillOpacity="0.9"
          stroke="#E98BAF"
          strokeWidth="2"
        />
        <path
          d="M33 31C41 15 58 11 56 26C54.5 36 43 36 34 34"
          fill="#FFD6E5"
          fillOpacity="0.9"
          stroke="#E98BAF"
          strokeWidth="2"
        />
        <path
          d="M30 35C20 37 12 46 18 52C24 57 30 47 31 37"
          fill="#F8BFD4"
          fillOpacity="0.88"
          stroke="#E98BAF"
          strokeWidth="1.8"
        />
        <path
          d="M34 35C44 37 52 46 46 52C40 57 34 47 33 37"
          fill="#F8BFD4"
          fillOpacity="0.88"
          stroke="#E98BAF"
          strokeWidth="1.8"
        />
        <circle cx="17" cy="24" r="2.2" fill="#FFFFFF" fillOpacity="0.8" />
        <circle cx="47" cy="24" r="2.2" fill="#FFFFFF" fillOpacity="0.8" />
      </g>
      <path d="M32 23V44" stroke="#C85C87" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M31.5 23C29 18 26 16 24 16" stroke="#C85C87" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M32.5 23C35 18 38 16 40 16" stroke="#C85C87" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function BlossomSvg({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M24 23C19 14 21 6 24 5C27 6 29 14 24 23Z"
          fill="#FFD6E5"
          stroke="#E98BAF"
          strokeWidth="1.4"
          transform={`rotate(${deg} 24 24)`}
        />
      ))}
      <circle cx="24" cy="24" r="4" fill="#FFF0F5" stroke="#E98BAF" strokeWidth="1.4" />
      <circle cx="24" cy="24" r="1.6" fill="#E98BAF" />
    </svg>
  );
}

export function RibbonDivider({ label }: { label?: string }) {
  return (
    <div className="my-4 flex items-center justify-center gap-3 px-4" aria-hidden="true">
      <div className="h-[1px] flex-1 max-w-[140px] bg-gradient-to-r from-transparent via-[#F8BFD4] to-[#E98BAF]" />
      <div className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 shadow-sm border border-[#FFD6E5]">
        <BowSvg className="w-6 h-4" />
        {label && (
          <span className="font-script text-base text-[#C85C87] tracking-wide">{label}</span>
        )}
      </div>
      <div className="h-[1px] flex-1 max-w-[140px] bg-gradient-to-l from-transparent via-[#F8BFD4] to-[#E98BAF]" />
    </div>
  );
}

interface FloatingParticle {
  id: number;
  kind: "heart" | "butterfly" | "blossom";
  left: string;
  size: number;
  duration: number;
  delay: number;
  sway: number;
}

const PARTICLES: FloatingParticle[] = [
  { id: 1, kind: "heart", left: "6%", size: 18, duration: 15, delay: 0, sway: 22 },
  { id: 2, kind: "butterfly", left: "14%", size: 28, duration: 18, delay: 2, sway: -28 },
  { id: 3, kind: "blossom", left: "24%", size: 20, duration: 16, delay: 4, sway: 18 },
  { id: 4, kind: "heart", left: "36%", size: 14, duration: 14, delay: 1, sway: -16 },
  { id: 5, kind: "butterfly", left: "52%", size: 26, duration: 20, delay: 3, sway: 26 },
  { id: 6, kind: "blossom", left: "65%", size: 22, duration: 17, delay: 5, sway: -20 },
  { id: 7, kind: "heart", left: "78%", size: 16, duration: 15, delay: 2.5, sway: 20 },
  { id: 8, kind: "butterfly", left: "88%", size: 28, duration: 19, delay: 0.5, sway: -24 },
  { id: 9, kind: "blossom", left: "94%", size: 18, duration: 16, delay: 6, sway: 16 },
];

export function FloatingAtmosphere() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
      aria-hidden="true"
    >
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: "106vh", x: 0, opacity: 0 }}
          animate={{
            y: ["106vh", "-12vh"],
            x: [0, p.sway, -p.sway * 0.6, p.sway * 0.4],
            opacity: [0, 0.72, 0.72, 0],
            rotate: p.kind === "blossom" ? [0, 120, 240, 360] : [-6, 6, -4, 4],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: p.left }}
          className="absolute"
        >
          {p.kind === "heart" && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="#F8BFD4">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {p.kind === "butterfly" && (
            <div style={{ width: p.size, height: p.size }}>
              <ButterflySvg className="w-full h-full opacity-85" />
            </div>
          )}
          {p.kind === "blossom" && (
            <div style={{ width: p.size, height: p.size }}>
              <BlossomSvg className="w-full h-full opacity-85" />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export function LoadingCurtain() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF7FA] via-[#FFE6F0] to-[#FFD6E5] px-6 text-center"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute h-24 w-24 rounded-full bg-white/70 blur-xl" />
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg border-2 border-[#F8BFD4]"
              >
                <ButterflySvg className="w-12 h-12" />
              </motion.div>
            </div>
            <p className="font-cursive text-4xl sm:text-5xl text-[#C85C87]">
              Ennoda Chinna Ulagam
            </p>
            <p className="font-sans-soft text-sm tracking-widest uppercase text-[#8B556D]">
              Namba azhagaana memories-ah open panrom...
            </p>
            <div className="mt-1 flex items-center gap-2">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={{ scale: [0.8, 1.35, 0.8], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  className="h-2.5 w-2.5 rounded-full bg-[#E98BAF]"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
