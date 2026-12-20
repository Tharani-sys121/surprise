"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Heart, MapPin, Plus, Trash2, Upload, X } from "lucide-react";
import { TimelineEntry } from "@/types/scrapbook";
import { fileToOptimizedDataUrl } from "@/lib/memoryStorage";
import { RibbonDivider } from "./DreamyDecorations";

interface MemoryTimelineProps {
  entries: TimelineEntry[];
  onAddEntry: (entry: Omit<TimelineEntry, "id" | "createdAt">) => void;
  onDeleteEntry: (id: string) => void;
}

export function MemoryTimeline({
  entries,
  onAddEntry,
  onDeleteEntry,
}: MemoryTimelineProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [caption, setCaption] = useState("");
  const [photoSrc, setPhotoSrc] = useState("/images/dinesh-mem-01.jpg");
  const fileRef = useRef<HTMLInputElement>(null);

  const handlePickPhoto = async (file: File) => {
    const url = await fileToOptimizedDataUrl(file);
    setPhotoSrc(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !caption.trim()) return;
    onAddEntry({
      title: title.trim(),
      date: date.trim() || "A Lovely Day",
      location: location.trim() || "Our Little World",
      caption: caption.trim(),
      photoSrc,
    });
    setTitle("");
    setDate("");
    setLocation("");
    setCaption("");
    setModalOpen(false);
  };

  return (
    <section id="timeline" className="relative py-20 px-4 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <RibbonDivider label="Namba Payanam" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-[#B84877]">
            Pink Ribbon Vazhiya Namba Kadhai
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#7D485F]">
            Namba vazhkaila nadantha azhagaana milestones ellam pink thread-layum heart icons-layum korthu vechirukkom.
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#F8BFD4] px-5 py-2 text-xs font-bold text-[#B84877] shadow-sm hover:bg-[#FFF0F5] transition cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#E98BAF]" />
            Pudhu Milestone Serkku
          </button>
        </motion.div>

        {/* Vertical Timeline Container */}
        <div className="relative">
          {/* Pink Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#FFD6E5] via-[#E98BAF] to-[#FFD6E5]"
          />

          <div className="space-y-12">
            {entries.map((entry, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Heart Node Icon */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white border-2 border-[#E98BAF] shadow-[0_0_20px_rgba(233,139,175,0.5)]">
                    <Heart className="w-5 h-5 text-[#E98BAF] fill-[#FFD6E5] animate-heart-beat" />
                  </div>

                  {/* Card Side */}
                  <div
                    className={`w-full md:w-[46%] pl-14 md:pl-0 ${
                      isEven ? "md:pr-8" : "md:pl-8"
                    }`}
                  >
                    <div className="glass-pink group relative rounded-[1.75rem] p-4 sm:p-5 transition hover:-translate-y-1">
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        aria-label={`Remove timeline entry ${entry.title}`}
                        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 rounded-full p-1.5 bg-white/80 text-[#A0647F] hover:text-[#C85C87] transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F5] border border-[#FFD6E5] px-3 py-1 text-[11px] font-bold text-[#C85C87]">
                          <Calendar className="w-3 h-3" />
                          {entry.date}
                        </span>
                        {entry.location && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-[#8B556D]">
                            <MapPin className="w-3 h-3 text-[#E98BAF]" />
                            {entry.location}
                          </span>
                        )}
                      </div>

                      <div className="overflow-hidden rounded-2xl border-4 border-white shadow-sm mb-3.5 aspect-[16/10] bg-[#FFF0F5]">
                        <img
                          src={entry.photoSrc}
                          alt={entry.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                        />
                      </div>

                      <h3 className="font-script text-2xl sm:text-3xl font-bold text-[#B84877]">
                        {entry.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#6F3952] leading-relaxed">
                        {entry.caption}
                      </p>
                    </div>
                  </div>

                  {/* Spacer Side on Desktop */}
                  <div className="hidden md:block md:w-[46%]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add Timeline Milestone Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#4F2035]/40 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 16 }}
              className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-2xl border-2 border-[#FFD6E5]"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-script text-3xl font-bold text-[#B84877]">
                  Pudhu Timeline Chapter Serkku
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full p-1 hover:bg-[#FFF0F5] text-[#8B556D] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handlePickPhoto(f);
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="w-full rounded-2xl border border-dashed border-[#E98BAF] bg-[#FFF0F5]/70 p-3 flex items-center gap-3 text-left hover:bg-[#FFF0F5] cursor-pointer"
                >
                  <img
                    src={photoSrc}
                    alt="Milestone preview"
                    className="h-14 w-14 rounded-xl object-cover shrink-0 border border-white shadow-xs"
                  />
                  <div>
                    <p className="text-xs font-bold text-[#B84877] flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" /> Milestone Photo Select Pannu
                    </p>
                    <p className="text-[11px] text-[#8B556D]">
                      Illatti default dreamy photo-ve irukkattum
                    </p>
                  </div>
                </button>

                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Milestone title *"
                  className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3.5 py-2.5 text-sm text-[#4F2035]"
                />

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="Thethi (e.g., 21-12-2003)"
                    className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3 py-2 text-sm text-[#4F2035]"
                  />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Edam (Location)"
                    className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3 py-2 text-sm text-[#4F2035]"
                  />
                </div>

                <textarea
                  rows={3}
                  required
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Antha naal-la enna nadanthuchu? *"
                  className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3.5 py-2 text-sm text-[#4F2035]"
                />

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-full px-4 py-2 text-xs font-semibold text-[#7D485F] cursor-pointer"
                  >
                    Vendaam
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-gradient-to-r from-[#E98BAF] to-[#C85C87] px-5 py-2 text-xs font-bold text-white shadow-sm cursor-pointer"
                  >
                    Milestone Save Pannu ♡
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
