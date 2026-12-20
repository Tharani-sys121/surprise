"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { MemoryCategoryId, MemoryPhoto } from "@/types/scrapbook";
import { MEMORY_CATEGORIES } from "@/lib/defaultData";
import { BlossomSvg, BowSvg, RibbonDivider } from "./DreamyDecorations";

interface MemoryCollectionsAndSlideshowProps {
  photos: MemoryPhoto[];
  onSelectCategoryInGallery: (category: MemoryCategoryId) => void;
  onOpenLightbox: (photo: MemoryPhoto) => void;
  autoStartSignal?: number;
}

export function MemoryCollectionsAndSlideshow({
  photos,
  onSelectCategoryInGallery,
  onOpenLightbox,
  autoStartSignal = 0,
}: MemoryCollectionsAndSlideshowProps) {
  return (
    <section id="memories" className="relative py-20 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <RibbonDivider label="Namba Memories" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-[#B84877]">
            Namba Manasoda Chapters
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#7D485F]">
            Namba siricha ovvoru nimishamum, azhagaana naatkalum pathirama vechirukka aaru special shelves.
          </p>
        </motion.div>

        {/* Automatic Photo Slideshow */}
        {photos.length > 0 && (
          <DreamySlideshow
            key={autoStartSignal}
            photos={photos}
            onOpenLightbox={onOpenLightbox}
          />
        )}

        {/* 6 Requested Memory Collection Chapters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MEMORY_CATEGORIES.map((category, idx) => {
            const catPhotos = photos.filter((p) => p.category === category.id);
            const cover = catPhotos[0];
            const secondary = catPhotos[1];

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="group glass-pink relative rounded-[1.75rem] p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_45px_-16px_rgba(233,139,175,0.45)]"
              >
                <div className="absolute -top-3 right-5">
                  <BowSvg className="w-9 h-6" />
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F5] border border-[#FFD6E5] px-3 py-1 text-[11px] font-bold text-[#C85C87]">
                      {category.badge}
                    </span>
                      <span className="text-xs font-semibold text-[#8B556D]">
                      {catPhotos.length} {catPhotos.length === 1 ? "memory" : "memories"}
                    </span>
                  </div>

                  <h3 className="font-script text-3xl font-bold text-[#B84877] flex items-center gap-2">
                    <span>{category.title}</span>
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#7D485F] leading-relaxed">
                    {category.tagline}
                  </p>

                  {/* Preview Mini-Collage */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {cover ? (
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(cover)}
                        className="relative aspect-[4/3] overflow-hidden rounded-xl border-2 border-white shadow-sm cursor-pointer"
                      >
                        <img
                          src={cover.src}
                          alt={cover.caption}
                          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                        />
                      </button>
                    ) : (
                      <div className="aspect-[4/3] rounded-xl bg-[#FFF0F5] border border-dashed border-[#F8BFD4] flex items-center justify-center text-xs text-[#B84877]">
                        <BlossomSvg className="w-6 h-6" />
                      </div>
                    )}

                    {secondary ? (
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(secondary)}
                        className="relative aspect-[4/3] overflow-hidden rounded-xl border-2 border-white shadow-sm cursor-pointer"
                      >
                        <img
                          src={secondary.src}
                          alt={secondary.caption}
                          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                        />
                      </button>
                    ) : (
                      <div className="aspect-[4/3] rounded-xl bg-[#FFF0F5]/70 border border-dashed border-[#F8BFD4] flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#B84877]/75">
                        <Heart className="w-4 h-4 text-[#E98BAF]" />
                        <span>Innum serkku</span>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCategoryInGallery(category.id)}
                  className="mt-5 w-full rounded-full bg-white/90 border border-[#F8BFD4] py-2.5 text-xs font-bold text-[#B84877] shadow-xs transition group-hover:bg-gradient-to-r group-hover:from-[#F8BFD4] group-hover:to-[#E98BAF] group-hover:text-white group-hover:border-transparent cursor-pointer"
                >
                  {category.title}-ah Paaru →
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function DreamySlideshow({
  photos,
  onOpenLightbox,
}: {
  photos: MemoryPhoto[];
  onOpenLightbox: (photo: MemoryPhoto) => void;
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [slideshowPlaying, setSlideshowPlaying] = useState(true);

  const safePhotos = photos.length > 0 ? photos : [];
  const currentIndex = safePhotos.length > 0 ? slideIndex % safePhotos.length : 0;
  const activeSlide = safePhotos[currentIndex];

  useEffect(() => {
    if (!slideshowPlaying || safePhotos.length <= 1) return;
    const id = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % safePhotos.length);
    }, 4500);
    return () => clearInterval(id);
  }, [slideshowPlaying, safePhotos.length]);

  const handleNext = () => {
    if (safePhotos.length === 0) return;
    setSlideIndex((prev) => (prev + 1) % safePhotos.length);
  };

  const handlePrev = () => {
    if (safePhotos.length === 0) return;
    setSlideIndex((prev) => (prev - 1 + safePhotos.length) % safePhotos.length);
  };

  if (!activeSlide) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="glass-blush relative rounded-[2rem] p-4 sm:p-6 mb-16 overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#C85C87]" />
          <span className="font-script text-2xl font-bold text-[#B84877]">
            Dreamy Memory Slideshow
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSlideshowPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#B84877] shadow-sm border border-[#F8BFD4] hover:bg-[#FFF0F5] transition cursor-pointer"
          >
            {slideshowPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Nirthu
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" /> Auto Odattum
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => onOpenLightbox(activeSlide)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E98BAF] px-4 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-[#C85C87] transition cursor-pointer"
          >
            <Expand className="w-3.5 h-3.5" /> Perusa Paaru
          </button>
        </div>
      </div>

      <div className="relative h-[300px] sm:h-[420px] w-full overflow-hidden rounded-2xl bg-[#FFF0F5] border border-[#FFD6E5]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id + "-" + currentIndex}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.75, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={activeSlide.src}
              alt={activeSlide.caption}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4F2035]/75 via-[#4F2035]/15 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Caption Overlay */}
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
          <div className="max-w-xl">
            <span className="inline-block rounded-full bg-white/25 backdrop-blur-md px-3 py-0.5 text-[11px] font-bold tracking-wider uppercase mb-2">
              {activeSlide.date}
            </span>
            <h3 className="font-handwriting text-2xl sm:text-3xl leading-snug drop-shadow">
              {activeSlide.caption}
            </h3>
            {activeSlide.note && (
              <p className="mt-1 text-xs sm:text-sm text-white/90 line-clamp-2">
                {activeSlide.note}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 backdrop-blur-md text-white hover:bg-white/40 transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 backdrop-blur-md text-white hover:bg-white/40 transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Slideshow Dots */}
      <div className="mt-4 flex items-center justify-center gap-1.5 flex-wrap">
        {safePhotos.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSlideIndex(idx)}
            aria-label={`View slide ${idx + 1}: ${p.caption}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === currentIndex
                ? "w-7 bg-[#E98BAF]"
                : "w-2 bg-[#F8BFD4]/70 hover:bg-[#E98BAF]/60"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}
