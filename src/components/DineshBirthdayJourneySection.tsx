"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  Heart,
  Infinity as InfinityIcon,
  MailOpen,
  Sparkles,
} from "lucide-react";
import { fileToOptimizedDataUrl } from "@/lib/memoryStorage";
import {
  BlossomSvg,
  BowSvg,
  ButterflySvg,
  RibbonDivider,
} from "./DreamyDecorations";

interface DineshBirthdayJourneySectionProps {
  dineshPhotoSrc: string;
  onUpdateDineshPhoto: (dataUrl: string) => void;
}

const JOURNEY_STEPS = [
  {
    date: "25.06.2021",
    title: "25 JUNE 2021 💗",
    subtitle: "Namba journey start aana naal...",
    description:
      "Thideernu namba vazhkai onna serntha naal—intha oru naal ennoda favourite forever bond-ah maarum nu appo theriyala.",
  },
  {
    date: "2022 – 2023",
    title: "Ennillatha Memories & Silly Sandai",
    subtitle: "Kannula thanni vara alavukku siricha naatkal",
    description:
      "Anju nimishathula mudinjura kutti sandai-la irunthu late-night kadhaigal varai, ovvoru naalum semma santhoshama pochu.",
  },
  {
    date: "2024 – 2025",
    title: "Udaiyaatha Oru Brotherhood",
    subtitle: "Kanavula kooda nenaikkatha alavukku closeness",
    description:
      "Ellaa suzhnilaiyilum pakkathulaye ninnu, orutharukku oruthar support-ah irunthu, namba bond innum strong aachu.",
  },
  {
    date: "21.12.2026",
    title: "Innum Onna & Unnoda Birthday Celebration 🎂",
    subtitle: "Special Happy Day: 21-12-2003 • 5+ Varusham Onna",
    description:
      "21-12-2003-la porantha ennoda favourite Eruma Maadu birthday-ah innaikku celebrate panrom—eppovum pola sirichikitte happy-ah iru da!",
  },
  {
    date: "Forever ♾️",
    title: "Namba Payanam Thodaruthu...",
    subtitle: "Eppovum un pakkathula, eppovum un kooda",
    description:
      "Varushangal evlo ponalum seri, enna nadanthalum seri, intha bandham eppovume maarave maaraathu.",
  },
];

const HEARTFELT_PARAGRAPHS = [
  "Happy Birthday da Eruma Maaduuu! 💓✨",
  "Namba journey start aanathu 25/06/2021. Ethula irunthu start aanathu, ippo varaikum continue aagittu irukku! 🥹💗",
  "Unkitta naan evlo close aaven nu kanavula kooda nenakkala. But now, you're my best part of life as a brother. 🥰❤️",
  "Enna aanaalum, you're my best dear! 💗 Seri yaaru enna sonnaalum seri, nee enna nenachaalum seri, enakku atha pathi kavala illa. Naan un kooda dhaan iruppen. 💯✅✨",
  "See dear, nee evlo sandai pottaalum, enna vittu ponaalum, evlo hide pannalum, nee enna pannalum enakku theriyum, seriya? So don't hide anything from me, dear. 💗",
  "Nee unnodaya life-la nalla irukkanum, happy-ah irukkanum. Athukku ennaala enna panna mudiyumo, atha naan pannuven. 💯‼️",
  "Naan un koodave irundhen, irukken, iruppen! 💓🤗",
  "Enna aanaalum, You're Only Mine Dinesh! 💯💗🔃",
  "Unnoda uyire edukka appavum un kooda dhaan iruppen! 😜💖‼️",
  "Forever my favourite Eruma Maadu! 🐃💗",
];

const SPECIAL_CARDS = [
  {
    title: "Yaaro-la Irunthu Uyiraana Bond",
    badge: "✿ Mudhal Adhyayam",
    note: "Naama ivlo close aavom nu kanavula kooda nenakkala—aana innaikku nee ennoda life-oda best part da.",
  },
  {
    title: "2021-la Irunthu Namba Payanam",
    badge: "💗 25.06.2021",
    note: "25/06/2021-la start aanathu, ippo varaikum konjam kooda koraiyama innum azhaga continue aagittu irukku.",
  },
  {
    title: "Unlimited Sandai & Unlimited Anbu",
    badge: "🎀 Brotherhood",
    note: "Aayiram vaatti sandai pottaalum, namba kulla irukka antha anbum care-um eppovume koraiyave koraiyaathu.",
  },
  {
    title: "Namba Kulla Secrets Ellam Illa",
    badge: "✨ Pure Nambikkai",
    note: "Nee evlo hide pannaalum, enna pannaalum enakku therinjidum—so enna irunthaalum enkitta marakkaama sollu dear.",
  },
  {
    title: "Naan Eppovum Un Kooda Iruppen",
    badge: "🌸 Always & Ever",
    note: "Naan un koodave irundhen, irukken, eppovume iruppen! Yaaru enna sonnaalum enakku athu pathi kavala illa.",
  },
  {
    title: "Eppovume Ennoda Dinesh",
    badge: "♾️ Unbreakable",
    note: "Enna aanaalum You're Only Mine Dinesh! Forever ennoda favourite Eruma Maadu nee dhaan.",
  },
];

const CONFETTI_PIECES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.6 + 2) % 98}%`,
  delay: (i % 7) * 0.14,
  duration: 2.6 + (i % 4) * 0.5,
  drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 8),
  color: ["#FFD6E5", "#F8BFD4", "#E98BAF", "#FFFFFF", "#FFB6D0"][i % 5],
  isHeart: i % 3 === 0,
}));

function PinkBalloon({
  left,
  delay,
  size = 54,
  color = "#FFD6E5",
}: {
  left: string;
  delay: number;
  size?: number;
  color?: string;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: 30, opacity: 0.85 }}
      animate={{ y: [-10, -34, -10], x: [-6, 8, -6] }}
      transition={{
        duration: 5.5,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ left, width: size }}
      className="pointer-events-none absolute top-4 z-10 hidden sm:block"
    >
      <svg viewBox="0 0 60 96" fill="none" className="w-full h-auto drop-shadow-sm">
        <ellipse
          cx="30"
          cy="28"
          rx="22"
          ry="26"
          fill={color}
          stroke="#E98BAF"
          strokeWidth="1.8"
        />
        <ellipse
          cx="22"
          cy="19"
          rx="5"
          ry="9"
          transform="rotate(-22 22 19)"
          fill="#FFFFFF"
          fillOpacity="0.6"
        />
        <path d="M27 54L33 54L30 58Z" fill="#E98BAF" />
        <path
          d="M30 58C26 68 35 76 28 88C26 91 29 94 31 96"
          stroke="#E98BAF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

function AnimatedBirthdayCake({
  candlesLit,
  onToggleCandles,
}: {
  candlesLit: boolean;
  onToggleCandles: () => void;
}) {
  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={onToggleCandles}
        title="Click to blow or relight the birthday candles!"
        className="group relative cursor-pointer focus:outline-none"
      >
        <svg
          viewBox="0 0 220 200"
          className="w-48 sm:w-56 h-auto drop-shadow-[0_12px_24px_rgba(233,139,175,0.38)] transition-transform duration-300 group-hover:scale-105"
          aria-label="Animated pink and white birthday cake"
        >
          {/* Plate */}
          <ellipse cx="110" cy="176" rx="88" ry="14" fill="#FFFFFF" stroke="#F8BFD4" strokeWidth="2.5" />

          {/* Bottom Layer */}
          <rect x="42" y="122" width="136" height="50" rx="14" fill="#FFD6E5" stroke="#E98BAF" strokeWidth="2.2" />
          {/* Bottom Frosting Drips */}
          <path
            d="M42 134 C56 146, 68 128, 82 142 C96 152, 108 130, 122 143 C136 153, 152 130, 178 138 L178 122 L42 122 Z"
            fill="#FFFFFF"
          />

          {/* Top Layer */}
          <rect x="64" y="80" width="92" height="44" rx="12" fill="#F8BFD4" stroke="#E98BAF" strokeWidth="2.2" />
          <path
            d="M64 92 C76 102, 86 88, 98 99 C110 107, 122 89, 134 99 C144 106, 150 93, 156 95 L156 80 L64 80 Z"
            fill="#FFF0F5"
          />

          {/* Cute Heart Decorations on Cake */}
          <circle cx="80" cy="156" r="4" fill="#E98BAF" />
          <circle cx="110" cy="156" r="4.5" fill="#C85C87" />
          <circle cx="140" cy="156" r="4" fill="#E98BAF" />

          {/* Candles */}
          {[84, 110, 136].map((x, idx) => (
            <g key={x}>
              <rect
                x={x - 4}
                y={46}
                width="8"
                height="34"
                rx="3"
                fill={idx === 1 ? "#FFFFFF" : "#FFE4EE"}
                stroke="#E98BAF"
                strokeWidth="1.6"
              />
              <path
                d={`M${x - 4} 58 L${x + 4} 54 M${x - 4} 68 L${x + 4} 64`}
                stroke="#F8BFD4"
                strokeWidth="1.5"
              />
              {candlesLit && (
                <motion.g
                  animate={{
                    scaleY: [1, 1.18, 0.94, 1.12, 1],
                    rotate: [-3, 3, -2, 2, -3],
                  }}
                  transition={{
                    duration: 1.1,
                    repeat: Infinity,
                    delay: idx * 0.2,
                  }}
                  style={{ transformOrigin: `${x}px 44px` }}
                >
                  <ellipse cx={x} cy="34" rx="7" ry="10" fill="#FFD6E5" fillOpacity="0.65" />
                  <path
                    d={`M${x} 24 C${x + 5} 32, ${x + 4} 42, ${x} 43 C${x - 4} 42, ${x - 5} 32, ${x} 24 Z`}
                    fill="#FFAE42"
                  />
                  <path
                    d={`M${x} 30 C${x + 2.5} 34, ${x + 2} 40, ${x} 41 C${x - 2} 40, ${x - 2.5} 34, ${x} 30 Z`}
                    fill="#FFF7C2"
                  />
                </motion.g>
              )}
            </g>
          ))}
        </svg>
      </button>
      <button
        type="button"
        onClick={onToggleCandles}
        className="mt-1 rounded-full bg-white/90 border border-[#F8BFD4] px-3.5 py-1 text-[11px] font-bold text-[#C85C87] shadow-xs hover:bg-[#FFF0F5] transition cursor-pointer"
      >
        {candlesLit ? "🕯️ Cake-ah Thottu Wish Kelu" : "✨ Candles-ah Thirumba Ethu"}
      </button>
    </div>
  );
}

export function DineshBirthdayJourneySection({
  dineshPhotoSrc,
  onUpdateDineshPhoto,
}: DineshBirthdayJourneySectionProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [confettiBurstKey, setConfettiBurstKey] = useState(1);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [finalCelebrationOpen, setFinalCelebrationOpen] = useState(false);

  const dineshPhotoInputRef = useRef<HTMLInputElement>(null);

  const handleDineshPhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToOptimizedDataUrl(file);
    onUpdateDineshPhoto(dataUrl);
    e.target.value = "";
  };

  const handleSpecialMessageClick = () => {
    setEnvelopeOpen(true);
    const el = document.getElementById("dinesh-heartfelt-letter");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleFinalBirthdayClick = () => {
    setConfettiBurstKey((k) => k + 1);
    setFinalCelebrationOpen(true);
  };

  return (
    <section
      id="our-journey"
      className="relative py-20 px-4 sm:px-8 overflow-hidden"
    >
      {/* Soft Pastel Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 h-[520px] w-[90%] max-w-5xl rounded-full bg-gradient-to-r from-[#FFD6E5]/55 via-[#FFF0F5]/75 to-[#F8BFD4]/55 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl space-y-20">
        {/* Section Grand Header */}
        <div className="text-center">
          <RibbonDivider label="25.06.2021 Mudhal Forever" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-4"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#F8BFD4] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#C85C87] shadow-xs mb-4">
              <Heart className="w-3.5 h-3.5 fill-[#E98BAF] text-[#E98BAF] animate-heart-beat" />
              Dinesh-kaana Special Birthday Edition
            </span>
            <h2 className="font-cursive text-4xl sm:text-6xl md:text-[64px] leading-tight text-[#B84877] drop-shadow-[0_2px_10px_rgba(255,214,229,0.9)]">
              Namba Journey – 25.06.2021 to Forever 💗
            </h2>
            <p className="mt-3 font-serif-dreamy italic text-xl sm:text-2xl text-[#6F3952] max-w-2xl mx-auto">
              Udaiyaatha anbu, silly sandai, santhosham, and namba azhagaana brotherhood-oda oru payanam.
            </p>
          </motion.div>
        </div>

        {/* 1. OUR JOURNEY STARTED */}
        <div className="glass-blush relative rounded-[2.25rem] p-6 sm:p-10 overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 text-center md:text-left">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFD6E5] px-4 py-1.5 text-xs font-extrabold tracking-widest text-[#B84877] shadow-xs">
                25 JUNE 2021 💗
              </span>
              <h3 className="mt-3 font-script text-3xl sm:text-5xl font-bold text-[#B84877]">
                “Namba journey start aana antha naal...”
              </h3>
            </div>
            <div className="flex items-center gap-2 rounded-2xl bg-white/85 border border-[#FFD6E5] px-4 py-3 shadow-xs">
              <ButterflySvg className="w-8 h-8" />
              <div className="text-left">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#C85C87]">
                  Innum Continue Aaguthu
                </p>
                <p className="text-xs sm:text-sm font-bold text-[#4F2035]">
                  25.06.2021 → 21.12.2026 → ♾️
                </p>
              </div>
            </div>
          </div>

          {/* Continuous Pink Timeline */}
          <div className="relative pl-8 sm:pl-10 space-y-7">
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              style={{ transformOrigin: "top" }}
              className="absolute left-3.5 sm:left-4 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-[#E98BAF] via-[#F8BFD4] to-[#E98BAF]"
            />

            {JOURNEY_STEPS.map((step, idx) => (
              <motion.div
                key={step.date}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative"
              >
                <div className="absolute -left-[29px] sm:-left-[34px] top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white border-2 border-[#E98BAF] shadow-sm">
                  {idx === JOURNEY_STEPS.length - 1 ? (
                    <InfinityIcon className="w-4 h-4 text-[#C85C87]" />
                  ) : (
                    <Heart className="w-4 h-4 text-[#E98BAF] fill-[#FFD6E5]" />
                  )}
                </div>

                <div className="rounded-2xl bg-white/85 border border-[#FFD6E5] p-5 shadow-xs transition hover:shadow-md hover:-translate-y-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="rounded-full bg-[#FFF0F5] border border-[#F8BFD4] px-3 py-0.5 text-xs font-bold text-[#C85C87]">
                      {step.date}
                    </span>
                    <span className="font-handwriting text-lg text-[#A0647F]">
                      {step.subtitle}
                    </span>
                  </div>
                  <h4 className="font-script text-2xl sm:text-3xl font-bold text-[#B84877]">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#6F3952] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. BIRTHDAY SPECIAL */}
        <div className="glass-pink relative rounded-[2.5rem] p-6 sm:p-12 overflow-hidden">
          {/* Floating Pink Balloons */}
          <PinkBalloon left="4%" delay={0} size={50} color="#FFD6E5" />
          <PinkBalloon left="12%" delay={1.2} size={42} color="#F8BFD4" />
          <PinkBalloon left="86%" delay={0.6} size={48} color="#FFD6E5" />
          <PinkBalloon left="92%" delay={1.8} size={40} color="#FFF0F5" />

          {/* Confetti Shower Animation */}
          <div
            key={confettiBurstKey}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden z-10"
          >
            {CONFETTI_PIECES.map((c) => (
              <motion.div
                key={c.id}
                initial={{ y: -20, x: 0, opacity: 0.95, rotate: 0 }}
                animate={{
                  y: ["0%", "480px"],
                  x: [0, c.drift, -c.drift * 0.5],
                  opacity: [0, 0.95, 0.9, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: c.duration,
                  delay: c.delay,
                  repeat: Infinity,
                  repeatDelay: 2.5,
                  ease: "easeOut",
                }}
                style={{ left: c.left }}
                className="absolute top-0"
              >
                {c.isHeart ? (
                  <Heart
                    className="w-3.5 h-3.5"
                    style={{ color: "#E98BAF", fill: c.color }}
                  />
                ) : (
                  <span
                    className="block h-2.5 w-2.5 rounded-sm shadow-xs"
                    style={{ backgroundColor: c.color }}
                  />
                )}
              </motion.div>
            ))}
          </div>

          <div className="relative z-20 text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <BlossomSvg className="w-6 h-6" />
              <BowSvg className="w-9 h-6" />
              <BlossomSvg className="w-6 h-6" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#F8BFD4] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#C85C87] shadow-xs mb-3">
                🎂 Special Happy Day • 21-12-2003 💗
              </span>
            </div>

            <motion.h3
              animate={{
                textShadow: [
                  "0 0 12px rgba(233,139,175,0.45)",
                  "0 0 26px rgba(233,139,175,0.85)",
                  "0 0 12px rgba(233,139,175,0.45)",
                ],
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="font-cursive text-4xl sm:text-6xl md:text-[62px] leading-tight text-[#B84877]"
            >
              Happy Birthday da Eruma Maaduuu! 💓✨
            </motion.h3>
            <p className="mt-3 text-sm sm:text-base text-[#7D485F]">
              Ennoda favourite person-ku ellam illatha sirippum, anbum, and sema happy birthday wishes-um da!
            </p>
          </div>

          <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Dinesh's Photograph Polaroid Frame */}
            <motion.div
              initial={{ opacity: 0, rotate: -3, y: 20 }}
              whileInView={{ opacity: 1, rotate: -2, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              className="lg:col-span-6 flex justify-center"
            >
              <div className="polaroid-card relative w-full max-w-sm">
                <div className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-24 rounded-sm z-10" />
                <div className="relative aspect-[4/4] w-full overflow-hidden rounded-xl bg-[#FFF0F5]">
                  <img
                    src={dineshPhotoSrc}
                    alt="Birthday Celebration Frame for Dinesh"
                    className="h-full w-full object-cover object-top"
                  />
                  <input
                    ref={dineshPhotoInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleDineshPhotoUpload}
                  />
                  <button
                    type="button"
                    onClick={() => dineshPhotoInputRef.current?.click()}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#F8BFD4] px-3.5 py-1.5 text-xs font-bold text-[#B84877] shadow-md hover:bg-[#FFD6E5] transition cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Dinesh Photo Upload Pannu</span>
                  </button>
                </div>
                <div className="mt-3 px-1 flex items-center justify-between">
                  <div>
                    <p className="font-handwriting text-2xl text-[#4F2035]">
                      Dinesh — Ennoda Favourite Eruma Maadu 🐃💗
                    </p>
                    <p className="text-xs font-bold text-[#C85C87]">
                      21-12-2003 • Special Happy Day 🎂
                    </p>
                  </div>
                  <Heart className="w-5 h-5 text-[#E98BAF] fill-[#FFD6E5]" />
                </div>
              </div>
            </motion.div>

            {/* Animated Birthday Cake + CTA */}
            <div className="lg:col-span-6 flex flex-col items-center text-center space-y-6">
              <AnimatedBirthdayCake
                candlesLit={candlesLit}
                onToggleCandles={() => {
                  setCandlesLit((lit) => !lit);
                  setConfettiBurstKey((k) => k + 1);
                }}
              />

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleSpecialMessageClick}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E98BAF] via-[#F49AC1] to-[#D96B96] px-8 py-4 text-base font-bold text-white shadow-[0_14px_30px_-8px_rgba(233,139,175,0.75)] transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 cursor-pointer"
                >
                  <MailOpen className="w-5 h-5" />
                  <span>Unakku Oru Special Message</span>
                  <Heart className="w-4 h-4 fill-white/85" />
                </button>
                <p className="text-xs font-semibold text-[#8B556D]">
                  Mela click panni unnoda birthday letter-ah padi da ✉️
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. MY HEARTFELT MESSAGE */}
        <div id="dinesh-heartfelt-letter" className="relative">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#F8BFD4] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#C85C87] mb-3">
              Manasula Irunthu Oru Kaditham 💌
            </span>
            <h3 className="font-cursive text-4xl sm:text-5xl text-[#B84877]">
              Ennoda Heartfelt Message
            </h3>
          </div>

          <div className="mx-auto max-w-3xl">
            <AnimatePresence mode="wait">
              {!envelopeOpen ? (
                <motion.button
                  key="closed-dinesh-envelope"
                  type="button"
                  onClick={() => setEnvelopeOpen(true)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -6, scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  className="group relative w-full rounded-[2.25rem] bg-gradient-to-br from-[#FFFFFF] via-[#FFF0F5] to-[#FFD6E5] p-8 sm:p-14 pt-20 border-2 border-[#F8BFD4] shadow-[0_22px_50px_-15px_rgba(233,139,175,0.55)] overflow-hidden text-center cursor-pointer"
                >
                  {/* Envelope Top Flap */}
                  <svg
                    viewBox="0 0 600 150"
                    preserveAspectRatio="none"
                    className="absolute top-0 left-0 w-full h-32 pointer-events-none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 0 L300 130 L600 0 Z"
                      fill="#FFE4EE"
                      stroke="#F8BFD4"
                      strokeWidth="2.5"
                      className="transition-transform duration-500 origin-top group-hover:scale-y-90"
                    />
                  </svg>

                  <div className="relative z-10 mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#E98BAF] to-[#C85C87] text-white shadow-lg border-4 border-white/90 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Heart className="w-7 h-7 fill-white/85" />
                  </div>

                  <p className="font-handwriting text-3xl sm:text-4xl text-[#4F2035]">
                    To: Ennoda Anbaana Brother Dinesh 💗
                  </p>
                  <p className="mt-2 font-script text-2xl text-[#C85C87]">
                    Intha pink envelope-ah touch panni open pannu ✨
                  </p>
                </motion.button>
              ) : (
                <motion.div
                  key="opened-dinesh-letter"
                  initial={{ opacity: 0, y: 40, scale: 0.94, rotateX: 16 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  transition={{ type: "spring", stiffness: 180, damping: 20 }}
                  className="relative rounded-[2.25rem] bg-gradient-to-b from-[#FFFFFF] via-[#FFF9FB] to-[#FFF0F5] p-6 sm:p-11 border-2 border-[#F8BFD4] shadow-[0_24px_60px_-15px_rgba(200,92,135,0.35)]"
                >
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <BowSvg className="w-12 h-8" />
                  </div>
                  <div className="absolute top-6 left-6 opacity-75 pointer-events-none">
                    <BlossomSvg className="w-7 h-7" />
                  </div>
                  <div className="absolute top-6 right-6 opacity-75 pointer-events-none">
                    <ButterflySvg className="w-8 h-8" />
                  </div>

                  <div className="mt-3 mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#FFE4EE] pb-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#C85C87]">
                      21.12.2003 • 25.06.2021 – Forever 💗
                    </span>
                    <button
                      type="button"
                      onClick={() => setEnvelopeOpen(false)}
                      className="text-xs font-bold text-[#8B556D] hover:text-[#C85C87] cursor-pointer"
                    >
                      Envelope-ah Moodu ✉️
                    </button>
                  </div>

                  <div className="letter-lined rounded-2xl bg-white/85 p-5 sm:p-8 border border-[#FFE4EE] shadow-inner space-y-4">
                    {HEARTFELT_PARAGRAPHS.map((para, idx) => (
                      <motion.p
                        key={idx}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.06 * idx, duration: 0.45 }}
                        className={`font-handwriting text-2xl sm:text-[27px] leading-[36px] ${
                          idx === 0 || idx === HEARTFELT_PARAGRAPHS.length - 1
                            ? "text-[#B84877] font-semibold"
                            : "text-[#4F2035]"
                        }`}
                      >
                        {para}
                      </motion.p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 4. SPECIAL MEMORY CARDS */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#F8BFD4] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#C85C87] mb-3">
              Special Memory Cards 🎀
            </span>
            <h3 className="font-cursive text-4xl sm:text-5xl text-[#B84877]">
              Namba Bond-oda Kutti Kutti Pieces
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPECIAL_CARDS.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-pink relative rounded-[1.85rem] p-6 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute -top-2.5 right-5">
                  <BowSvg className="w-8 h-5" />
                </div>

                <div>
                  <span className="inline-block rounded-full bg-[#FFF0F5] border border-[#FFD6E5] px-3 py-1 text-[11px] font-bold text-[#C85C87] mb-3">
                    {card.badge}
                  </span>
                  <h4 className="font-script text-3xl font-bold text-[#B84877] leading-snug">
                    {card.title}
                  </h4>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#6F3952] leading-relaxed">
                    {card.note}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#FFE4EE] flex items-center justify-between text-xs font-bold text-[#C85C87]">
                  <span>Pink Ink-la Save Pannathu</span>
                  <Heart className="w-4 h-4 fill-[#FFD6E5] text-[#E98BAF]" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 5. FINAL SURPRISE */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2.5rem] bg-gradient-to-br from-[#FFFFFF] via-[#FFF0F5] to-[#FFD6E5] p-8 sm:p-14 border-2 border-[#F8BFD4] shadow-[0_24px_65px_-16px_rgba(233,139,175,0.55)] text-center overflow-hidden"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <BlossomSvg className="w-7 h-7" />
            <motion.div
              animate={{ scale: [1, 1.24, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md border-2 border-[#F8BFD4]"
            >
              <Heart className="w-8 h-8 text-[#E98BAF] fill-[#FFD6E5]" />
            </motion.div>
            <ButterflySvg className="w-9 h-9" />
          </div>

          <p className="font-handwriting text-3xl sm:text-4xl leading-relaxed text-[#4F2035] max-w-3xl mx-auto">
            Varushangal odalam, suzhnilaigal maaralam, aayiram vaatti namba sandai kooda podalam... aana oru vishayam matum eppovume maaraathu. Ennoda life-la unakku eppovume oru special place irukkum, dear! 💗
          </p>

          <div className="mt-7 space-y-1.5 font-script text-2xl sm:text-3xl font-bold text-[#B84877]">
            <p>21.12.2003 – Unnoda Special Happy Day 🎂</p>
            <p>25.06.2021 – Namba Beginning.</p>
            <p>21.12.2026 – Innum Onna Irukkom.</p>
            <p>Namba journey innum thodaruthu... ♾️</p>
          </div>

          <div className="mt-9">
            <motion.button
              type="button"
              onClick={handleFinalBirthdayClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              animate={{
                boxShadow: [
                  "0 0 18px rgba(233,139,175,0.55)",
                  "0 0 34px rgba(200,92,135,0.85)",
                  "0 0 18px rgba(233,139,175,0.55)",
                ],
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F8BFD4] via-[#E98BAF] to-[#C85C87] px-8 py-4 text-base sm:text-lg font-bold text-white cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>Once Again, Happy Birthday Dinesh! 🎂💗</span>
            </motion.button>
          </div>

          <AnimatePresence>
            {finalCelebrationOpen && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                className="mt-7 mx-auto max-w-xl rounded-2xl bg-white/90 border border-[#F8BFD4] px-6 py-4 shadow-md"
              >
                <p className="font-cursive text-3xl sm:text-4xl text-[#B84877]">
                  Forever Cheers, Eruma Maadu! 💓✨
                </p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#7D485F]">
                  Varura ellaa naalum unakku sirippum, vetriyum, santhoshamum matum thaan varanum da! 🎂🎀
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
