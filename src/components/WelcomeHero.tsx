"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Camera, Heart, Sparkles, Upload } from "lucide-react";
import { MemoryPhoto } from "@/types/scrapbook";
import { fileToOptimizedDataUrl } from "@/lib/memoryStorage";
import { BlossomSvg, BowSvg, ButterflySvg } from "./DreamyDecorations";

interface WelcomeHeroProps {
  featuredPhotos: MemoryPhoto[];
  heroPhotoSrc: string;
  onUpdateHeroPhoto: (dataUrl: string) => void;
  onExploreClick: () => void;
  onAddPhotoClick: () => void;
  onPhotoClick: (photo: MemoryPhoto) => void;
}

export function WelcomeHero({
  featuredPhotos,
  heroPhotoSrc,
  onUpdateHeroPhoto,
  onExploreClick,
  onAddPhotoClick,
  onPhotoClick,
}: WelcomeHeroProps) {
  const previewSet = featuredPhotos.slice(0, 3);
  const heroUploadRef = useRef<HTMLInputElement>(null);

  const handleHeroPhotoChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToOptimizedDataUrl(file);
    onUpdateHeroPhoto(dataUrl);
    e.target.value = "";
  };

  return (
    <section
      id="welcome"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 px-4 sm:px-8"
    >
      {/* Dreamy Pastel Radial Backdrop Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#FFD6E5]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-[420px] w-[420px] rounded-full bg-[#F8BFD4]/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#FFF0F5] blur-3xl"
      />

      {/* Animated Hero Butterflies & Hearts */}
      <motion.div
        animate={{ y: [0, -16, 0], x: [0, 10, 0], rotate: [-6, 4, -6] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-28 left-[8%] hidden md:block"
        aria-hidden="true"
      >
        <ButterflySvg className="w-12 h-12 drop-shadow-sm" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 14, 0], x: [0, -12, 0], rotate: [5, -6, 5] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="pointer-events-none absolute top-36 right-[10%] hidden md:block"
        aria-hidden="true"
      >
        <ButterflySvg className="w-14 h-14 drop-shadow-sm" />
      </motion.div>

      <motion.div
        animate={{ scale: [1, 1.15, 1], y: [0, -8, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-20 left-[14%] hidden lg:block"
        aria-hidden="true"
      >
        <Heart className="w-8 h-8 text-[#E98BAF]/60 fill-[#FFD6E5]" />
      </motion.div>

      <div className="relative z-20 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Copy & Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 shadow-sm border border-[#F8BFD4] mb-6"
          >
            <BlossomSvg className="w-4 h-4" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C85C87]">
              Special Happy Day: 21-12-2003 • 25.06.2021 to Forever
            </span>
            <Heart className="w-3.5 h-3.5 text-[#E98BAF] fill-[#E98BAF] animate-heart-beat" />
          </motion.div>

          <h1 className="font-cursive text-5xl sm:text-6xl md:text-7xl leading-[1.12] text-[#B84877] drop-shadow-[0_2px_10px_rgba(255,214,229,0.9)]">
            Happiest Birthday Dear 💗🎀
          </h1>

          <p className="mt-5 font-serif-dreamy italic text-2xl sm:text-3xl text-[#6F3952] max-w-xl mx-auto lg:mx-0">
            Azhagaana memories ellam sernthu vaazhura namba kutti pink ulagam.
          </p>

          <p className="mt-4 text-sm sm:text-base text-[#7D485F] max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Happy Birthday da Eruma Maaduuu! Pastel pages-kulla, Polaroid photos, kai-ezhuthu kadithangal, and soft isai-yoda—namba siricha ellaa nimishamum inga eppovume uyiroda irukkum.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              type="button"
              onClick={onExploreClick}
              className="group relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E98BAF] via-[#F29BBC] to-[#E98BAF] px-8 py-4 text-base font-bold text-white shadow-[0_14px_30px_-8px_rgba(233,139,175,0.65)] transition-all duration-300 hover:shadow-[0_18px_36px_-6px_rgba(200,92,135,0.7)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 transition-transform group-hover:rotate-12" />
              <span>Namba Memories-ah Paarkalam</span>
              <Heart className="w-4 h-4 fill-white/80 transition-transform group-hover:scale-125" />
            </button>

            <button
              type="button"
              onClick={onAddPhotoClick}
              className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#F8BFD4] px-6 py-4 text-sm font-bold text-[#B84877] shadow-sm transition hover:bg-[#FFF0F5] hover:border-[#E98BAF] cursor-pointer"
            >
              <Upload className="w-4 h-4 text-[#E98BAF]" />
              <span>Pudhu Polaroid Serkku</span>
            </button>
          </motion.div>

          {/* Mini Scrapbook Stats */}
          <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm font-semibold text-[#8B556D]">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFD6E5] text-[#B84877]">
                ✿
              </span>
              <span>6 Special Chapters</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFD6E5] text-[#B84877]">
                ♡
              </span>
              <span>Pathirama Save Aagum</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFD6E5] text-[#B84877]">
                ♪
              </span>
              <span>Soft Paattu Petti</span>
            </div>
          </div>
        </motion.div>

        {/* Right Floating Polaroid Collage with Main Birthday Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex items-center justify-center min-h-[400px] sm:min-h-[460px]"
        >
          {/* Decorative Halo Frame */}
          <div className="absolute inset-4 rounded-[3rem] bg-gradient-to-br from-white/70 to-[#FFD6E5]/55 border border-white/80 shadow-xl backdrop-blur-md" />
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-30">
            <BowSvg className="w-14 h-9 drop-shadow-sm" />
          </div>

          <div className="relative w-full max-w-[370px] h-[380px] sm:h-[430px]">
            {previewSet[1] && (
              <motion.button
                type="button"
                onClick={() => onPhotoClick(previewSet[1])}
                whileHover={{ scale: 1.05, rotate: -10, zIndex: 35 }}
                className="polaroid-card absolute top-4 left-0 sm:-left-4 w-40 sm:w-48 -rotate-6 text-left cursor-pointer z-10"
              >
                <div className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-16 -rotate-2 rounded-sm opacity-90" />
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-[#FFF0F5]">
                  <img
                    src={previewSet[1].src}
                    alt={previewSet[1].caption}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="mt-2 font-handwriting text-base text-[#57253B] line-clamp-1">
                  {previewSet[1].caption}
                </p>
              </motion.button>
            )}

            {previewSet[2] && (
              <motion.button
                type="button"
                onClick={() => onPhotoClick(previewSet[2])}
                whileHover={{ scale: 1.05, rotate: 9, zIndex: 35 }}
                className="polaroid-card absolute bottom-3 right-0 sm:-right-4 w-40 sm:w-48 rotate-6 text-left cursor-pointer z-20"
              >
                <div className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-16 rotate-3 rounded-sm opacity-90" />
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-[#FFF0F5]">
                  <img
                    src={previewSet[2].src}
                    alt={previewSet[2].caption}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="mt-2 font-handwriting text-base text-[#57253B] line-clamp-1">
                  {previewSet[2].caption}
                </p>
              </motion.button>
            )}

            {/* Main Birthday Hero Polaroid */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.04, rotate: 0 }}
              className="polaroid-card absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 sm:w-64 rotate-1 text-left z-30"
            >
              <div className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-20 rounded-sm opacity-95" />
              <div className="relative aspect-[4/4] w-full overflow-hidden rounded-xl bg-[#FFF0F5]">
                <img
                  src={heroPhotoSrc}
                  alt="Happiest Birthday Dear Dinesh"
                  onClick={() => previewSet[0] && onPhotoClick({ ...previewSet[0], src: heroPhotoSrc, caption: "Happiest Birthday Dear Dinesh 🎂💗" })}
                  className="h-full w-full object-cover object-top cursor-pointer"
                />
                <input
                  ref={heroUploadRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleHeroPhotoChange}
                />
                <button
                  type="button"
                  onClick={() => heroUploadRef.current?.click()}
                  title="Upload Birthday Photo"
                  className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-white/90 border border-[#F8BFD4] px-2.5 py-1 text-[11px] font-bold text-[#B84877] shadow-sm hover:bg-[#FFD6E5] transition cursor-pointer"
                >
                  <Camera className="w-3 h-3" />
                  <span>Photo Maathu</span>
                </button>
              </div>
              <p className="mt-2.5 font-handwriting text-xl text-[#4F2035] line-clamp-1">
                Happiest Birthday Dear 🎂💗
              </p>
              <p className="text-[11px] font-semibold text-[#C85C87] tracking-wide">
                Dinesh • Special Happy Day 21-12-2003 🎂
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
