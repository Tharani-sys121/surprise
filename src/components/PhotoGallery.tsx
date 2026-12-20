"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Heart,
  ImagePlus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { MemoryCategoryId, MemoryPhoto } from "@/types/scrapbook";
import { MEMORY_CATEGORIES } from "@/lib/defaultData";
import { fileToOptimizedDataUrl } from "@/lib/memoryStorage";
import { BowSvg, RibbonDivider } from "./DreamyDecorations";

interface PhotoGalleryProps {
  photos: MemoryPhoto[];
  selectedCategory: MemoryCategoryId | "all" | "favorites";
  onSelectCategory: (cat: MemoryCategoryId | "all" | "favorites") => void;
  onAddPhoto: (photo: Omit<MemoryPhoto, "id" | "createdAt">) => void;
  onUpdatePhoto: (id: string, updates: Partial<MemoryPhoto>) => void;
  onDeletePhoto: (id: string) => void;
  lightboxPhoto: MemoryPhoto | null;
  onOpenLightbox: (photo: MemoryPhoto | null) => void;
  addModalOpen: boolean;
  onSetAddModalOpen: (open: boolean) => void;
}

export function PhotoGallery({
  photos,
  selectedCategory,
  onSelectCategory,
  onAddPhoto,
  onUpdatePhoto,
  onDeletePhoto,
  lightboxPhoto,
  onOpenLightbox,
  addModalOpen,
  onSetAddModalOpen,
}: PhotoGalleryProps) {
  const [searchQuery, setSearchQuery] = useState("");

  // Add Photo Form State
  const [newImageSrc, setNewImageSrc] = useState<string>("");
  const [newCaption, setNewCaption] = useState("");
  const [newDate, setNewDate] = useState(() =>
    new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
    })
  );
  const [newCategory, setNewCategory] = useState<MemoryCategoryId>("beautiful-moments");
  const [newNote, setNewNote] = useState("");
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const addFileInputRef = useRef<HTMLInputElement>(null);

  // Lightbox Edit / Replace / Delete State
  const [isEditingInLightbox, setIsEditingInLightbox] = useState(false);
  const [editCaption, setEditCaption] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editNote, setEditNote] = useState("");
  const [editCategory, setEditCategory] = useState<MemoryCategoryId>("beautiful-moments");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const replaceFileInputRef = useRef<HTMLInputElement>(null);

  const filteredPhotos = photos.filter((p) => {
    const matchesCategory =
      selectedCategory === "all"
        ? true
        : selectedCategory === "favorites"
        ? Boolean(p.isFavorite)
        : p.category === selectedCategory;

    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.caption.toLowerCase().includes(q) ||
      p.date.toLowerCase().includes(q) ||
      (p.note ?? "").toLowerCase().includes(q);

    return matchesCategory && matchesQuery;
  });

  // Sync edit form helper
  const beginEditingLightbox = () => {
    if (!lightboxPhoto) return;
    setEditCaption(lightboxPhoto.caption);
    setEditDate(lightboxPhoto.date);
    setEditNote(lightboxPhoto.note ?? "");
    setEditCategory(lightboxPhoto.category);
    setIsEditingInLightbox((v) => !v);
  };

  const closeLightbox = () => {
    setIsEditingInLightbox(false);
    setConfirmDeleteId(null);
    onOpenLightbox(null);
  };

  // Keyboard navigation for Full-Screen Lightbox
  useEffect(() => {
    if (!lightboxPhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsEditingInLightbox(false);
        setConfirmDeleteId(null);
        onOpenLightbox(null);
      } else if (e.key === "ArrowRight") {
        const list = filteredPhotos.length > 0 ? filteredPhotos : photos;
        const idx = list.findIndex((p) => p.id === lightboxPhoto.id);
        if (idx !== -1 && list.length > 1) {
          setIsEditingInLightbox(false);
          setConfirmDeleteId(null);
          onOpenLightbox(list[(idx + 1) % list.length]);
        }
      } else if (e.key === "ArrowLeft") {
        const list = filteredPhotos.length > 0 ? filteredPhotos : photos;
        const idx = list.findIndex((p) => p.id === lightboxPhoto.id);
        if (idx !== -1 && list.length > 1) {
          setIsEditingInLightbox(false);
          setConfirmDeleteId(null);
          onOpenLightbox(list[(idx - 1 + list.length) % list.length]);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxPhoto, filteredPhotos, photos, onOpenLightbox]);

  const handleFilePicked = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setUploading(true);
    try {
      const dataUrl = await fileToOptimizedDataUrl(file);
      setNewImageSrc(dataUrl);
    } finally {
      setUploading(false);
    }
  };

  const handleReplaceFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !lightboxPhoto) return;
    const dataUrl = await fileToOptimizedDataUrl(file);
    onUpdatePhoto(lightboxPhoto.id, { src: dataUrl });
    onOpenLightbox({ ...lightboxPhoto, src: dataUrl });
    e.target.value = "";
  };

  const handleSubmitNewPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageSrc || !newCaption.trim()) return;
    const tilts = [-2.4, -1.6, 1.4, 2.2, -1.2, 1.9];
    const randomTilt = tilts[photos.length % tilts.length];
    onAddPhoto({
      src: newImageSrc,
      caption: newCaption.trim(),
      date: newDate.trim() || "Today",
      category: newCategory,
      note: newNote.trim(),
      tilt: randomTilt,
      isFavorite: false,
    });
    setNewImageSrc("");
    setNewCaption("");
    setNewNote("");
    onSetAddModalOpen(false);
  };

  const handleSaveEdits = () => {
    if (!lightboxPhoto) return;
    const updates: Partial<MemoryPhoto> = {
      caption: editCaption.trim() || lightboxPhoto.caption,
      date: editDate.trim() || lightboxPhoto.date,
      note: editNote.trim(),
      category: editCategory,
    };
    onUpdatePhoto(lightboxPhoto.id, updates);
    onOpenLightbox({ ...lightboxPhoto, ...updates });
    setIsEditingInLightbox(false);
  };

  const navigateLightbox = (dir: 1 | -1) => {
    if (!lightboxPhoto) return;
    const list = filteredPhotos.length > 0 ? filteredPhotos : photos;
    if (list.length <= 1) return;
    const idx = list.findIndex((p) => p.id === lightboxPhoto.id);
    const current = idx === -1 ? 0 : idx;
    const next = (current + dir + list.length) % list.length;
    setIsEditingInLightbox(false);
    setConfirmDeleteId(null);
    onOpenLightbox(list[next]);
  };

  const getCategoryTitle = (id: MemoryCategoryId) =>
    MEMORY_CATEGORIES.find((c) => c.id === id)?.title ?? id;

  return (
    <section id="gallery" className="relative py-20 px-4 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <RibbonDivider label="Polaroid Gallery" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-[#B84877]">
            Namba Polaroid Pinboard
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#7D485F]">
            Entha Polaroid-ah venumnaalum click panni full-screen-la paaru, photo replace pannu, caption edit pannu, illatti pudhu memories pin pannu!
          </p>
        </motion.div>

        {/* Controls Bar: Filter Pills + Search + Upload Button */}
        <div className="glass-pink rounded-3xl p-4 sm:p-5 mb-10 space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#C85C87] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Caption, date, illatti story search pannu..."
                className="w-full rounded-full bg-white/90 border border-[#F8BFD4] pl-10 pr-4 py-2 text-sm text-[#4F2035] placeholder:text-[#A8758C] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
              />
            </div>

            <button
              type="button"
              onClick={() => onSetAddModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E98BAF] to-[#D96B96] px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" />
              <span>Pudhu Photo Upload Pannu</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectCategory("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#E98BAF] text-white shadow-sm"
                  : "bg-white/80 text-[#7B4A60] border border-[#FFD6E5] hover:bg-[#FFF0F5]"
              }`}
            >
              Ellame ({photos.length})
            </button>

            <button
              type="button"
              onClick={() => onSelectCategory("favorites")}
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                selectedCategory === "favorites"
                  ? "bg-[#E98BAF] text-white shadow-sm"
                  : "bg-white/80 text-[#7B4A60] border border-[#FFD6E5] hover:bg-[#FFF0F5]"
              }`}
            >
              <Heart className="w-3 h-3 fill-current" />
              Pudichathu ({photos.filter((p) => p.isFavorite).length})
            </button>

            {MEMORY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#E98BAF] text-white shadow-sm"
                    : "bg-white/80 text-[#7B4A60] border border-[#FFD6E5] hover:bg-[#FFF0F5]"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Pinterest-Style Masonry Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="glass-pink rounded-3xl p-12 text-center">
            <Sparkles className="w-8 h-8 text-[#E98BAF] mx-auto mb-3" />
            <p className="font-script text-3xl text-[#B84877]">
              Intha view-la innum Polaroids illa
            </p>
            <p className="mt-1 text-sm text-[#7D485F] mb-5">
              Pudhu photo upload pannu illatti &quot;Ellame&quot; click panni ellaa memories-ah yum paaru!
            </p>
            <button
              type="button"
              onClick={() => onSetAddModalOpen(true)}
              className="rounded-full bg-[#E98BAF] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#C85C87] transition cursor-pointer"
            >
              + Oru Memory Pin Pannu
            </button>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {filteredPhotos.map((photo, index) => {
              const tiltDeg = photo.tilt ?? (index % 2 === 0 ? -1.5 : 1.5);
              return (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45 }}
                  className="break-inside-avoid"
                >
                  <div
                    style={{ transform: `rotate(${tiltDeg}deg)` }}
                    className="polaroid-card group relative hover:!rotate-0"
                  >
                    {/* Washi Tape Accent */}
                    <div
                      aria-hidden="true"
                      className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-20 -rotate-2 rounded-sm z-10"
                    />

                    {/* Photo Container */}
                    <div className="relative overflow-hidden rounded-xl bg-[#FFF0F5]">
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(photo)}
                        className="block w-full cursor-pointer focus:outline-none"
                      >
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          loading="lazy"
                          className="w-full h-auto object-cover transition duration-700 group-hover:scale-[1.04]"
                        />
                      </button>

                      {/* Floating Like Heart */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUpdatePhoto(photo.id, { isFavorite: !photo.isFavorite });
                        }}
                        aria-label={photo.isFavorite ? "Remove from liked" : "Like photo"}
                        className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 backdrop-blur-sm shadow-sm transition hover:scale-110 cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 transition ${
                            photo.isFavorite
                              ? "text-[#E98BAF] fill-[#E98BAF]"
                              : "text-[#B84877]"
                          }`}
                        />
                      </button>

                      {/* Category Chip */}
                      <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-white/85 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold text-[#B84877] shadow-xs">
                        {getCategoryTitle(photo.category)}
                      </span>
                    </div>

                    {/* Polaroid Caption & Date */}
                    <div
                      onClick={() => onOpenLightbox(photo)}
                      className="mt-3 px-1 cursor-pointer"
                    >
                      <p className="font-handwriting text-xl leading-snug text-[#4F2035]">
                        {photo.caption}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between text-[11px] font-semibold text-[#A0647F]">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#E98BAF]" />
                          {photo.date}
                        </span>
                        <span className="text-[#C85C87] opacity-0 group-hover:opacity-100 transition">
                          Paaru / Edit →
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add New Photo Modal */}
      <AnimatePresence>
        {addModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#4F2035]/40 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 20, opacity: 0 }}
              className="relative w-full max-w-lg rounded-[2rem] bg-white p-6 sm:p-7 shadow-2xl border-2 border-[#FFD6E5] max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <BowSvg className="w-7 h-5" />
                  <h3 className="font-script text-3xl font-bold text-[#B84877]">
                    Pudhu Memory Pin Pannu
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSetAddModalOpen(false)}
                  aria-label="Close upload modal"
                  className="rounded-full p-1.5 hover:bg-[#FFF0F5] text-[#8B556D] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitNewPhoto} className="space-y-4">
                {/* Drag & Drop Upload Box */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) handleFilePicked(file);
                  }}
                  onClick={() => addFileInputRef.current?.click()}
                  className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center transition cursor-pointer ${
                    dragActive
                      ? "border-[#E98BAF] bg-[#FFD6E5]/35"
                      : "border-[#F8BFD4] bg-[#FFF0F5]/65 hover:bg-[#FFF0F5]"
                  }`}
                >
                  <input
                    ref={addFileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFilePicked(file);
                    }}
                  />
                  {newImageSrc ? (
                    <div className="w-full space-y-2">
                      <img
                        src={newImageSrc}
                        alt="Uploaded preview"
                        className="mx-auto max-h-52 rounded-xl object-contain shadow-sm"
                      />
                      <p className="text-xs font-semibold text-[#C85C87]">
                        Vera photo mathanum-na inga click or drop pannu
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm mb-2">
                        <Upload className="w-5 h-5 text-[#E98BAF]" />
                      </div>
                      <p className="text-sm font-bold text-[#57253B]">
                        {uploading ? "Photo ready aaguthu..." : "Inga click pannu illatti photo drag pannu"}
                      </p>
                      <p className="text-xs text-[#8B556D] mt-0.5">
                        PNG, JPG, WEBP — browser-la pathirama save aagum
                      </p>
                    </>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#8B556D] mb-1">
                    Polaroid Caption *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCaption}
                    onChange={(e) => setNewCaption(e.target.value)}
                    placeholder="e.g., Maalai nerathu ice cream nadai"
                    className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3.5 py-2.5 text-sm text-[#4F2035] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#8B556D] mb-1">
                      Thethi (Date)
                    </label>
                    <input
                      type="text"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      placeholder="Dec 20, 2026"
                      className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3.5 py-2.5 text-sm text-[#4F2035] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#8B556D] mb-1">
                      Memory Chapter
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as MemoryCategoryId)}
                      className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3.5 py-2.5 text-sm text-[#4F2035] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
                    >
                      {MEMORY_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#8B556D] mb-1">
                    Kutti Kadhai / Note (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Intha moment eppadi special-ah irunthuchu nu ezhuthu..."
                    className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3.5 py-2 text-sm text-[#4F2035] focus:outline-none focus:ring-2 focus:ring-[#E98BAF]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onSetAddModalOpen(false)}
                    className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#7D485F] hover:bg-[#FFF0F5] cursor-pointer"
                  >
                    Vendaam
                  </button>
                  <button
                    type="submit"
                    disabled={!newImageSrc || !newCaption.trim() || uploading}
                    className="rounded-full bg-gradient-to-r from-[#E98BAF] to-[#C85C87] px-6 py-2.5 text-sm font-bold text-white shadow-md disabled:opacity-45 cursor-pointer"
                  >
                    Scrapbook-la Save Pannu ♡
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Lightbox Gallery Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#33101F]/80 backdrop-blur-md p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-[2rem] bg-white border-2 border-[#FFD6E5] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close full screen gallery"
                className="absolute top-3 right-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#57253B] shadow-md hover:bg-[#FFD6E5] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Photo Viewer */}
              <div className="lg:col-span-7 relative bg-[#FFF0F5] flex items-center justify-center min-h-[280px] sm:min-h-[420px] max-h-[55vh] lg:max-h-[92vh]">
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.caption}
                  className="max-h-full max-w-full object-contain p-3 sm:p-5"
                />

                {/* Prev / Next Navigation */}
                <button
                  type="button"
                  onClick={() => navigateLightbox(-1)}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#B84877] shadow-md hover:bg-white transition cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateLightbox(1)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#B84877] shadow-md hover:bg-white transition cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Details & Controls Sidebar */}
              <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between overflow-y-auto">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="rounded-full bg-[#FFF0F5] border border-[#FFD6E5] px-3 py-1 text-xs font-bold text-[#C85C87]">
                      {getCategoryTitle(lightboxPhoto.category)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const nextFav = !lightboxPhoto.isFavorite;
                        onUpdatePhoto(lightboxPhoto.id, { isFavorite: nextFav });
                        onOpenLightbox({ ...lightboxPhoto, isFavorite: nextFav });
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F5] px-3 py-1 text-xs font-bold text-[#B84877] hover:bg-[#FFD6E5] transition cursor-pointer"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          lightboxPhoto.isFavorite ? "fill-[#E98BAF] text-[#E98BAF]" : ""
                        }`}
                      />
                      {lightboxPhoto.isFavorite ? "Pudichirukku" : "Like"}
                    </button>
                  </div>

                  {isEditingInLightbox ? (
                    <div className="space-y-3 mt-2">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#8B556D] mb-1">
                          Caption
                        </label>
                        <input
                          type="text"
                          value={editCaption}
                          onChange={(e) => setEditCaption(e.target.value)}
                          className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3 py-2 text-sm text-[#4F2035]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#8B556D] mb-1">
                          Thethi (Date)
                        </label>
                        <input
                          type="text"
                          value={editDate}
                          onChange={(e) => setEditDate(e.target.value)}
                          className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3 py-2 text-sm text-[#4F2035]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#8B556D] mb-1">
                          Chapter
                        </label>
                        <select
                          value={editCategory}
                          onChange={(e) => setEditCategory(e.target.value as MemoryCategoryId)}
                          className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3 py-2 text-sm text-[#4F2035]"
                        >
                          {MEMORY_CATEGORIES.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#8B556D] mb-1">
                          Memory Note
                        </label>
                        <textarea
                          rows={3}
                          value={editNote}
                          onChange={(e) => setEditNote(e.target.value)}
                          className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3 py-2 text-sm text-[#4F2035]"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={handleSaveEdits}
                          className="inline-flex items-center gap-1 rounded-full bg-[#E98BAF] px-4 py-2 text-xs font-bold text-white hover:bg-[#C85C87] cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" /> Maathangala Save Pannu
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsEditingInLightbox(false)}
                          className="rounded-full px-4 py-2 text-xs font-semibold text-[#7D485F] hover:bg-[#FFF0F5] cursor-pointer"
                        >
                          Vendaam
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="font-handwriting text-3xl text-[#4F2035] leading-snug">
                        {lightboxPhoto.caption}
                      </h3>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C85C87]">
                        <Calendar className="w-3.5 h-3.5" />
                        {lightboxPhoto.date}
                      </p>
                      <p className="mt-4 text-sm text-[#6F3952] leading-relaxed bg-[#FFF7FA] rounded-2xl p-4 border border-[#FFE4EE]">
                        {lightboxPhoto.note ||
                          "Namba pink scrapbook-la pathirama save pannirukka oru azhagaana chinna nimisham."}
                      </p>
                    </>
                  )}
                </div>

                {/* Actions: Replace, Edit, Delete */}
                <div className="mt-6 pt-4 border-t border-[#FFE4EE] space-y-2.5">
                  <input
                    ref={replaceFileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleReplaceFile}
                  />

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => replaceFileInputRef.current?.click()}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F8BFD4] bg-[#FFF0F5] px-4 py-2 text-xs font-bold text-[#B84877] hover:bg-[#FFD6E5] transition cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Photo Maathu
                    </button>

                    <button
                      type="button"
                      onClick={beginEditingLightbox}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F8BFD4] bg-white px-4 py-2 text-xs font-bold text-[#6F3952] hover:bg-[#FFF0F5] transition cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit Pannu
                    </button>
                  </div>

                  {confirmDeleteId === lightboxPhoto.id ? (
                    <div className="flex items-center justify-between rounded-2xl bg-[#FFF0F5] border border-[#F8BFD4] px-3.5 py-2">
                      <span className="text-xs font-semibold text-[#B84877]">
                        Intha Polaroid-ah delete pannalama?
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-xs font-semibold text-[#7D485F] px-2 py-1 cursor-pointer"
                        >
                          Irukkattum
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const idToRemove = lightboxPhoto.id;
                            onOpenLightbox(null);
                            onDeletePhoto(idToRemove);
                          }}
                          className="rounded-full bg-[#C85C87] px-3 py-1 text-xs font-bold text-white cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(lightboxPhoto.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#A0647F] hover:text-[#C85C87] hover:bg-[#FFF0F5] transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Photo Delete Pannu
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
