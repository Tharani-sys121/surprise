"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, RotateCcw } from "lucide-react";
import { BlossomSvg, BowSvg, ButterflySvg } from "./DreamyDecorations";

interface FinalSectionProps {
  onReliveClick: () => void;
}

export function FinalSection({ onReliveClick }: FinalSectionProps) {
  return (
    <footer className="relative py-24 px-4 sm:px-8 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#FFD6E5]/70 via-[#FFF0F5]/60 to-transparent"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-3xl glass-blush rounded-[2.5rem] p-8 sm:p-14 text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <BlossomSvg className="w-6 h-6" />
          <BowSvg className="w-10 h-7" />
          <ButterflySvg className="w-8 h-8" />
        </div>

        <p className="font-cursive text-3xl sm:text-5xl md:text-[52px] leading-snug text-[#B84877]">
          Vazhkai-nu solrathu chinna chinna nimishangal thaan, aana intha memories thaan atha azhagaakkuthu. 💗
        </p>

        <p className="mt-4 font-serif-dreamy italic text-lg sm:text-xl text-[#7D485F]">
          Eppovume save panni, manasoda pathirama vechirukkum namba pink &amp; white chinna ulagam.
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={onReliveClick}
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F8BFD4] via-[#E98BAF] to-[#D96B96] px-8 py-4 text-base font-bold text-white shadow-[0_14px_30px_-8px_rgba(233,139,175,0.7)] transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ella Memory-yum Thirumba Paarkalam</span>
            <Heart className="w-4 h-4 fill-white/85" />
          </button>
        </div>

        <p className="mt-8 text-xs font-semibold tracking-wider uppercase text-[#A0647F]">
          🎀 &amp; Ellam Illatha Memories-oda Seithathu
        </p>
      </motion.div>
    </footer>
  );
}
