"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Edit3,
  Gift,
  Heart,
  KeyRound,
  Lock,
  Sparkles,
  Unlock,
} from "lucide-react";
import { SecretMemory } from "@/types/scrapbook";
import { BlossomSvg, BowSvg, ButterflySvg, RibbonDivider } from "./DreamyDecorations";

interface SpecialSurpriseSectionProps {
  secretUnlocked: boolean;
  secretNote: string;
  secretMemories: SecretMemory[];
  onUnlockSecret: () => void;
  onUpdateSecretNote: (note: string) => void;
}

interface BurstPetal {
  id: number;
  x: number;
  y: number;
  rotate: number;
  kind: "heart" | "blossom";
}

export function SpecialSurpriseSection({
  secretUnlocked,
  secretNote,
  secretMemories,
  onUnlockSecret,
  onUpdateSecretNote,
}: SpecialSurpriseSectionProps) {
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);
  const [burstPetals, setBurstPetals] = useState<BurstPetal[]>([]);

  const [passcode, setPasscode] = useState("");
  const [passcodeError, setPasscodeError] = useState("");
  const [editingSecret, setEditingSecret] = useState(false);
  const [secretDraft, setSecretDraft] = useState(secretNote);

  const triggerSurprise = () => {
    setSurpriseRevealed(true);
    const items: BurstPetal[] = Array.from({ length: 24 }, (_, idx) => {
      const angle = (idx / 24) * Math.PI * 2;
      const dist = 90 + ((idx * 37) % 140);
      return {
        id: Date.now() + idx,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 40,
        rotate: (idx % 2 === 0 ? 1 : -1) * (40 + idx * 12),
        kind: idx % 2 === 0 ? "heart" : "blossom",
      };
    });
    setBurstPetals(items);
    window.setTimeout(() => setBurstPetals([]), 2200);
  };

  const handleUnlockAttempt = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = passcode.trim().toLowerCase();
    if (cleaned === "love" || cleaned === "forever" || cleaned === "pink" || cleaned === "memories") {
      setPasscodeError("");
      onUnlockSecret();
    } else {
      setPasscodeError("Hint: 'love', 'forever' nu podu — illatti keezha irukka Golden Key-ah tap pannu ♡");
    }
  };

  return (
    <section id="surprise" className="relative py-20 px-4 sm:px-8">
      <div className="mx-auto max-w-5xl space-y-14">
        <RibbonDivider label="Special Surprise" />

        {/* Part 1: Click for a Surprise */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-blush relative rounded-[2.25rem] p-7 sm:p-12 text-center overflow-hidden"
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <BowSvg className="w-12 h-8" />
          </div>

          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-[#B84877] mt-2">
            Unakku Mattum Oru Kutti Magic
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#7D485F] max-w-lg mx-auto">
            Keezha irukka ribbon button-ah click pannu—hearts, pookkal ellam paranthu vanthu oru sweet message sollum!
          </p>

          <div className="relative inline-block mt-7">
            <button
              type="button"
              onClick={triggerSurprise}
              className="relative z-10 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F8BFD4] via-[#E98BAF] to-[#D96B96] px-8 py-4 text-base font-bold text-white shadow-[0_14px_30px_-8px_rgba(233,139,175,0.75)] transition hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Gift className="w-5 h-5" />
              <span>Surprise Paakka Click Pannu</span>
              <Sparkles className="w-5 h-5" />
            </button>

            {/* Confetti Hearts & Flowers Burst */}
            <AnimatePresence>
              {burstPetals.map((petal) => (
                <motion.div
                  key={petal.id}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                  animate={{
                    x: petal.x,
                    y: petal.y,
                    opacity: 0,
                    scale: 1.25,
                    rotate: petal.rotate,
                  }}
                  transition={{ duration: 1.8, ease: "easeOut" }}
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  {petal.kind === "heart" ? (
                    <Heart className="w-5 h-5 text-[#E98BAF] fill-[#FFD6E5]" />
                  ) : (
                    <BlossomSvg className="w-6 h-6" />
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Revealed Animated Message */}
          <AnimatePresence>
            {surpriseRevealed && (
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 rounded-[1.75rem] bg-white/90 border-2 border-[#FFD6E5] p-6 sm:p-8 shadow-lg max-w-2xl mx-auto relative"
              >
                <div className="flex items-center justify-center gap-3 mb-3">
                  <BlossomSvg className="w-6 h-6" />
                  <ButterflySvg className="w-8 h-8" />
                  <BlossomSvg className="w-6 h-6" />
                </div>
                <p className="font-script text-3xl sm:text-4xl font-bold text-[#B84877]">
                  Nee Ennoda Favourite Notification, Soft-aana Idam, &amp; Happiest Memory Da 💗
                </p>
                <p className="mt-3 text-sm sm:text-base text-[#6F3952] leading-relaxed">
                  Naatkal evlo vegama ponalum seri, ovvoru naalayum sirippum anbum niraiya maathunathukku romba thanks da! Innum neraiya memories edukkanum namba.
                </p>
                <button
                  type="button"
                  onClick={triggerSurprise}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#C85C87] hover:underline cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Thirumba Hearts &amp; Pookkal Pozhiyattum
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Part 2: Secret Memory Vault with Unlock Effect */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-pink relative rounded-[2.25rem] p-6 sm:p-10 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {!secretUnlocked ? (
              <motion.div
                key="locked-vault"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="text-center max-w-md mx-auto py-4"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#FFD6E5] to-[#E98BAF] text-white shadow-lg border-2 border-white"
                >
                  <Lock className="w-7 h-7" />
                </motion.div>

                <h3 className="font-script text-3xl sm:text-4xl font-bold text-[#B84877]">
                  Secret Memory Vault
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#7D485F]">
                  Rendu hidden keepsakes intha heart padlock pinnadi pathirama irukku. Open panna secret word (<span className="font-bold text-[#C85C87]">love</span> illatti <span className="font-bold text-[#C85C87]">forever</span>) podu!
                </p>

                <form onSubmit={handleUnlockAttempt} className="mt-5 flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Secret word podu (e.g. love)"
                    className="flex-1 rounded-full border border-[#F8BFD4] bg-white/95 px-4 py-2.5 text-sm text-center sm:text-left text-[#4F2035] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#E98BAF] to-[#C85C87] px-6 py-2.5 text-sm font-bold text-white shadow-md hover:shadow-lg transition cursor-pointer"
                  >
                    <Unlock className="w-4 h-4" />
                    Thora
                  </button>
                </form>

                {passcodeError && (
                  <p className="mt-2 text-xs font-semibold text-[#C85C87]">{passcodeError}</p>
                )}

                <button
                  type="button"
                  onClick={onUnlockSecret}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-[#F8BFD4] px-4 py-1.5 text-xs font-bold text-[#B84877] hover:bg-[#FFF0F5] transition cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5 text-[#E98BAF]" />
                  Golden Key-ah Thottu Udane Open Pannu
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="unlocked-vault"
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFD6E5] text-[#C85C87] shadow-xs">
                      <Unlock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#C85C87]">
                        Secret Vault Open Aayiduchu ♡
                      </span>
                      <h3 className="font-script text-3xl font-bold text-[#B84877]">
                        Hidden Keepsakes &amp; Ragasiyangal
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Editable Secret Note */}
                <div className="rounded-2xl bg-white/85 border border-[#FFD6E5] p-5 mb-7">
                  {editingSecret ? (
                    <div className="space-y-3">
                      <textarea
                        rows={3}
                        value={secretDraft}
                        onChange={(e) => setSecretDraft(e.target.value)}
                        className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] p-3 font-handwriting text-xl text-[#4F2035]"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingSecret(false)}
                          className="rounded-full px-4 py-1.5 text-xs font-semibold text-[#7D485F] cursor-pointer"
                        >
                          Vendaam
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateSecretNote(secretDraft);
                            setEditingSecret(false);
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-[#E98BAF] px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" /> Secret Note Save Pannu
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <p className="font-handwriting text-2xl text-[#57253B] leading-relaxed">
                        {secretNote}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSecretDraft(secretNote);
                          setEditingSecret(true);
                        }}
                        className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#FFF0F5] border border-[#F8BFD4] px-3.5 py-1.5 text-xs font-bold text-[#B84877] hover:bg-[#FFD6E5] cursor-pointer"
                      >
                        <Edit3 className="w-3 h-3" /> Edit Pannu
                      </button>
                    </div>
                  )}
                </div>

                {/* Secret Polaroids */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {secretMemories.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.15 }}
                      className="polaroid-card flex flex-col sm:flex-row gap-4 items-center"
                    >
                      <div className="w-full sm:w-40 aspect-square shrink-0 overflow-hidden rounded-xl bg-[#FFF0F5]">
                        <img
                          src={item.photoSrc}
                          alt={item.title}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="text-left">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#C85C87]">
                          {item.date}
                        </span>
                        <h4 className="font-script text-2xl font-bold text-[#B84877]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs font-semibold text-[#7D485F]">
                          {item.caption}
                        </p>
                        <p className="mt-2 font-handwriting text-lg text-[#4F2035] bg-[#FFF0F5] rounded-xl px-3 py-2">
                          “{item.whisper}”
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
