"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Menu,
  Music,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Upload,
  Volume2,
  X,
} from "lucide-react";
import { BowSvg } from "./DreamyDecorations";
import { MusicTrackId } from "@/lib/musicSynth";

interface FloatingNavAndMusicProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
  trackName: string;
  onSelectTrack: (track: MusicTrackId) => void;
  onUploadCustomAudio: (file: File) => void;
  volume: number;
  onVolumeChange: (v: number) => void;
  onOpenAddPhoto: () => void;
  onResetScrapbook: () => void;
}

const NAV_ITEMS = [
  { label: "Varaverpu", href: "#welcome" },
  { label: "Dinesh 🎂", href: "#our-journey" },
  { label: "Memories", href: "#memories" },
  { label: "Photos", href: "#gallery" },
  { label: "Payanam", href: "#timeline" },
  { label: "Kadithangal", href: "#letters" },
  { label: "Surprise", href: "#surprise" },
];

export function FloatingNavAndMusic({
  isPlaying,
  onToggleMusic,
  trackName,
  onSelectTrack,
  onUploadCustomAudio,
  volume,
  onVolumeChange,
  onOpenAddPhoto,
  onResetScrapbook,
}: FloatingNavAndMusicProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [musicDrawerOpen, setMusicDrawerOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const audioInputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      {/* Top Floating Glassmorphic Navigation */}
      <header className="fixed top-3 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none">
        <div className="mx-auto max-w-6xl pointer-events-auto">
          <nav
            aria-label="Scrapbook navigation"
            className="glass-pink flex items-center justify-between rounded-full px-4 py-2.5 sm:px-6"
          >
            <a
              href="#welcome"
              className="flex items-center gap-2 text-[#C85C87] hover:opacity-85 transition"
            >
              <BowSvg className="w-7 h-5 shrink-0" />
              <span className="font-script text-xl sm:text-2xl font-bold tracking-tight">
                Ennoda Ulagam
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-[#6F3952] transition hover:bg-[#FFD6E5]/60 hover:text-[#C85C87]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenAddPhoto}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F8BFD4] to-[#E98BAF] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:shadow-md hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Photo Serkku</span>
                <span className="sm:hidden">Add</span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmReset((v) => !v)}
                title="Default memories-ku thirumba pogalama"
                aria-label="Default memories-ku thirumba pogalama"
                className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F8BFD4] bg-white/80 text-[#9B5C77] transition hover:bg-[#FFF0F5] hover:text-[#C85C87] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/80 border border-[#F8BFD4] text-[#C85C87] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </nav>

          {/* Reset Confirmation Popover */}
          <AnimatePresence>
            {confirmReset && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-2 ml-auto w-72 rounded-2xl glass-pink p-4 text-xs text-[#57253B]"
              >
                <p className="font-semibold mb-2">
                  Default scrapbook memories-ah restore pannalama?
                </p>
                <p className="text-[#7D485F] mb-3">
                  Ithu neenga upload panna photos-ah browser storage-la irunthu clear pannum.
                </p>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-full px-3 py-1 border border-[#F8BFD4] hover:bg-white cursor-pointer"
                  >
                    Vendaam
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetScrapbook();
                      setConfirmReset(false);
                    }}
                    className="rounded-full px-3 py-1 bg-[#E98BAF] text-white font-semibold hover:bg-[#C85C87] cursor-pointer"
                  >
                    Restore Pannu
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="lg:hidden mt-2 rounded-3xl glass-pink p-4"
              >
                <div className="grid grid-cols-2 gap-2">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 rounded-2xl bg-white/75 px-3.5 py-2.5 text-sm font-semibold text-[#6F3952] hover:bg-[#FFD6E5]/70"
                    >
                      <Heart className="w-3.5 h-3.5 text-[#E98BAF] fill-[#FFD6E5]" />
                      {item.label}
                    </a>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-[#FFD6E5] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      onResetScrapbook();
                      setMobileMenuOpen(false);
                    }}
                    className="text-xs font-medium text-[#8B556D] hover:text-[#C85C87] flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Default-ku Maathu
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Bottom-Right Floating Music Player */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        <AnimatePresence>
          {musicDrawerOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              className="w-72 rounded-3xl glass-pink p-4 text-[#4F2035]"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-[#C85C87]" />
                  <span className="font-script text-lg font-bold text-[#C85C87]">
                    Dreamy Paattu
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMusicDrawerOpen(false)}
                  aria-label="Close music settings"
                  className="rounded-full p-1 hover:bg-[#FFD6E5]/60 cursor-pointer"
                >
                  <X className="w-4 h-4 text-[#8B556D]" />
                </button>
              </div>

              <div className="space-y-2 mb-3">
                <button
                  type="button"
                  onClick={() => onSelectTrack("musicbox")}
                  className={`w-full text-left rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                    trackName.includes("Blush Waltz")
                      ? "bg-[#FFD6E5] text-[#4F2035]"
                      : "bg-white/75 text-[#7B4A60] hover:bg-[#FFF0F5]"
                  }`}
                >
                  🎀 Blush Waltz (Paattu Petti)
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTrack("lullaby")}
                  className={`w-full text-left rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                    trackName.includes("Pookkal Isai")
                      ? "bg-[#FFD6E5] text-[#4F2035]"
                      : "bg-white/75 text-[#7B4A60] hover:bg-[#FFF0F5]"
                  }`}
                >
                  ✿ Pookkal Isai (Soft Chimes)
                </button>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <Volume2 className="w-4 h-4 text-[#C85C87] shrink-0" />
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  aria-label="Music volume"
                  className="w-full accent-[#E98BAF] cursor-pointer"
                />
              </div>

              <input
                ref={audioInputRef}
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onUploadCustomAudio(file);
                }}
              />
              <button
                type="button"
                onClick={() => audioInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#E98BAF] bg-white/70 py-2 text-xs font-semibold text-[#C85C87] hover:bg-[#FFF0F5] transition cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                Unnoda Pudicha Paattu Upload Pannu (.mp3)
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="glass-pink flex items-center gap-2 rounded-full p-1.5 pr-3 shadow-lg">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isPlaying ? "Pause background music" : "Play background music"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#F8BFD4] to-[#E98BAF] text-white shadow-sm transition hover:scale-105 active:scale-95 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={() => setMusicDrawerOpen((v) => !v)}
            className="flex items-center gap-2 text-left cursor-pointer"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C85C87]">
                {isPlaying ? "Paattu Oduthu ♪" : "Paattu Pause-la"}
              </p>
              <p className="text-xs font-semibold text-[#57253B] max-w-[130px] truncate">
                {trackName}
              </p>
            </div>
            {isPlaying && (
              <div className="flex items-end gap-0.5 h-4 px-1" aria-hidden="true">
                {[0.6, 1, 0.45, 0.85].map((h, idx) => (
                  <motion.span
                    key={idx}
                    animate={{ height: ["35%", `${h * 100}%`, "35%"] }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      delay: idx * 0.15,
                    }}
                    className="w-1 rounded-full bg-[#E98BAF]"
                  />
                ))}
              </div>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
