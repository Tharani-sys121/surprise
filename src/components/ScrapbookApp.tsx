"use client";

import React, { useCallback, useEffect, useState } from "react";
import { DEFAULT_SCRAPBOOK_DATA } from "@/lib/defaultData";
import {
  loadScrapbookData,
  resetScrapbookData,
  saveScrapbookData,
} from "@/lib/memoryStorage";
import { musicEngine, MusicTrackId } from "@/lib/musicSynth";
import {
  LoveLetter,
  MemoryCategoryId,
  MemoryPhoto,
  ScrapbookData,
  TimelineEntry,
} from "@/types/scrapbook";
import { FloatingAtmosphere, LoadingCurtain } from "./DreamyDecorations";
import { FloatingNavAndMusic } from "./FloatingNavAndMusic";
import { WelcomeHero } from "./WelcomeHero";
import { DineshBirthdayJourneySection } from "./DineshBirthdayJourneySection";
import { MemoryCollectionsAndSlideshow } from "./MemoryCollectionsAndSlideshow";
import { PhotoGallery } from "./PhotoGallery";
import { MemoryTimeline } from "./MemoryTimeline";
import { LoveLettersSection } from "./LoveLettersSection";
import { SpecialSurpriseSection } from "./SpecialSurpriseSection";
import { FinalSection } from "./FinalSection";

export function ScrapbookApp() {
  const [data, setData] = useState<ScrapbookData>(DEFAULT_SCRAPBOOK_DATA);
  const [hydrated, setHydrated] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<
    MemoryCategoryId | "all" | "favorites"
  >("all");
  const [lightboxPhoto, setLightboxPhoto] = useState<MemoryPhoto | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [slideshowRestartSignal, setSlideshowRestartSignal] = useState(0);

  // Music state
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackName, setTrackName] = useState(musicEngine.getTrackName());
  const [volume, setVolume] = useState(0.35);

  useEffect(() => {
    let active = true;
    loadScrapbookData(DEFAULT_SCRAPBOOK_DATA).then((loaded) => {
      if (active) {
        setData(loaded);
        setHydrated(true);
      }
    });
    return () => {
      active = false;
      musicEngine.pause();
    };
  }, []);

  const updateAndPersist = useCallback(
    (updater: (prev: ScrapbookData) => ScrapbookData) => {
      setData((prev) => {
        const next = updater(prev);
        saveScrapbookData(next);
        return next;
      });
    },
    []
  );

  // Photo CRUD
  const handleAddPhoto = (photo: Omit<MemoryPhoto, "id" | "createdAt">) => {
    const newPhoto: MemoryPhoto = {
      ...photo,
      id: `photo-${Date.now()}`,
      createdAt: Date.now(),
    };
    updateAndPersist((prev) => ({
      ...prev,
      photos: [newPhoto, ...prev.photos],
    }));
  };

  const handleUpdatePhoto = (id: string, updates: Partial<MemoryPhoto>) => {
    updateAndPersist((prev) => ({
      ...prev,
      photos: prev.photos.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
  };

  const handleDeletePhoto = (id: string) => {
    updateAndPersist((prev) => ({
      ...prev,
      photos: prev.photos.filter((p) => p.id !== id),
    }));
  };

  // Timeline CRUD
  const handleAddTimelineEntry = (
    entry: Omit<TimelineEntry, "id" | "createdAt">
  ) => {
    const newEntry: TimelineEntry = {
      ...entry,
      id: `tl-${Date.now()}`,
      createdAt: Date.now(),
    };
    updateAndPersist((prev) => ({
      ...prev,
      timeline: [...prev.timeline, newEntry],
    }));
  };

  const handleDeleteTimelineEntry = (id: string) => {
    updateAndPersist((prev) => ({
      ...prev,
      timeline: prev.timeline.filter((item) => item.id !== id),
    }));
  };

  // Love Letters CRUD
  const handleAddLetter = (letter: Omit<LoveLetter, "id" | "createdAt">) => {
    const newLetter: LoveLetter = {
      ...letter,
      id: `letter-${Date.now()}`,
      createdAt: Date.now(),
    };
    updateAndPersist((prev) => ({
      ...prev,
      letters: [newLetter, ...prev.letters],
    }));
  };

  const handleUpdateLetter = (id: string, updates: Partial<LoveLetter>) => {
    updateAndPersist((prev) => ({
      ...prev,
      letters: prev.letters.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    }));
  };

  const handleDeleteLetter = (id: string) => {
    updateAndPersist((prev) => ({
      ...prev,
      letters: prev.letters.filter((l) => l.id !== id),
    }));
  };

  // Secret Vault
  const handleUnlockSecret = () => {
    updateAndPersist((prev) => ({
      ...prev,
      secretUnlocked: true,
    }));
  };

  const handleUpdateSecretNote = (note: string) => {
    updateAndPersist((prev) => ({
      ...prev,
      secretNote: note,
    }));
  };

  const handleUpdateDineshPhoto = (dataUrl: string) => {
    updateAndPersist((prev) => ({
      ...prev,
      dineshPhotoSrc: dataUrl,
    }));
  };

  // Music Handlers
  const handleToggleMusic = () => {
    const nowPlaying = musicEngine.toggle();
    setIsPlaying(nowPlaying);
  };

  const handleSelectTrack = (trackId: MusicTrackId) => {
    const wasPlaying = musicEngine.isPlaying();
    musicEngine.setTrack(trackId);
    setTrackName(musicEngine.getTrackName());
    if (wasPlaying) {
      musicEngine.start();
      setIsPlaying(true);
    }
  };

  const handleUploadCustomAudio = (file: File) => {
    const blobUrl = URL.createObjectURL(file);
    musicEngine.setCustomAudio(blobUrl);
    setTrackName(file.name.replace(/\.[^.]+$/, ""));
    setIsPlaying(true);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    musicEngine.setVolume(val);
  };

  // Navigation Actions
  const handleExploreClick = () => {
    if (!musicEngine.isPlaying()) {
      musicEngine.start();
      setIsPlaying(true);
    }
    const el = document.getElementById("our-journey");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectCategoryFromChapters = (category: MemoryCategoryId) => {
    setSelectedCategory(category);
    const el = document.getElementById("gallery");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleReliveEveryMemory = () => {
    setSlideshowRestartSignal((s) => s + 1);
    if (!musicEngine.isPlaying()) {
      musicEngine.start();
      setIsPlaying(true);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResetScrapbook = async () => {
    const restored = await resetScrapbookData(DEFAULT_SCRAPBOOK_DATA);
    setData(restored);
    setSelectedCategory("all");
  };

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden transition-opacity duration-500 ${
        hydrated ? "opacity-100" : "opacity-95"
      }`}
    >
      <LoadingCurtain />
      <FloatingAtmosphere />

      <FloatingNavAndMusic
        isPlaying={isPlaying}
        onToggleMusic={handleToggleMusic}
        trackName={trackName}
        onSelectTrack={handleSelectTrack}
        onUploadCustomAudio={handleUploadCustomAudio}
        volume={volume}
        onVolumeChange={handleVolumeChange}
        onOpenAddPhoto={() => setAddModalOpen(true)}
        onResetScrapbook={handleResetScrapbook}
      />

      <main className="relative z-20">
        <WelcomeHero
          featuredPhotos={data.photos}
          heroPhotoSrc={data.dineshPhotoSrc ?? "/images/dinesh-mem-01.jpg"}
          onUpdateHeroPhoto={handleUpdateDineshPhoto}
          onExploreClick={handleExploreClick}
          onAddPhotoClick={() => setAddModalOpen(true)}
          onPhotoClick={(photo) => setLightboxPhoto(photo)}
        />

        <DineshBirthdayJourneySection
          dineshPhotoSrc={data.dineshPhotoSrc ?? "/images/dinesh-mem-01.jpg"}
          onUpdateDineshPhoto={handleUpdateDineshPhoto}
        />

        <MemoryCollectionsAndSlideshow
          photos={data.photos}
          onSelectCategoryInGallery={handleSelectCategoryFromChapters}
          onOpenLightbox={(photo) => setLightboxPhoto(photo)}
          autoStartSignal={slideshowRestartSignal}
        />

        <PhotoGallery
          photos={data.photos}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddPhoto={handleAddPhoto}
          onUpdatePhoto={handleUpdatePhoto}
          onDeletePhoto={handleDeletePhoto}
          lightboxPhoto={lightboxPhoto}
          onOpenLightbox={setLightboxPhoto}
          addModalOpen={addModalOpen}
          onSetAddModalOpen={setAddModalOpen}
        />

        <MemoryTimeline
          entries={data.timeline}
          onAddEntry={handleAddTimelineEntry}
          onDeleteEntry={handleDeleteTimelineEntry}
        />

        <LoveLettersSection
          letters={data.letters}
          onAddLetter={handleAddLetter}
          onUpdateLetter={handleUpdateLetter}
          onDeleteLetter={handleDeleteLetter}
        />

        <SpecialSurpriseSection
          secretUnlocked={data.secretUnlocked}
          secretNote={data.secretNote}
          secretMemories={data.secretMemories}
          onUnlockSecret={handleUnlockSecret}
          onUpdateSecretNote={handleUpdateSecretNote}
        />
      </main>

      <FinalSection onReliveClick={handleReliveEveryMemory} />
    </div>
  );
}
