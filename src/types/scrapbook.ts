export type MemoryCategoryId =
  | "beautiful-moments"
  | "crazy-memories"
  | "favourite-pictures"
  | "unforgettable-days"
  | "little-happiness"
  | "forever-memories";

export interface MemoryCategoryMeta {
  id: MemoryCategoryId;
  title: string;
  tagline: string;
  accent: string;
  badge: string;
}

export interface MemoryPhoto {
  id: string;
  src: string;
  caption: string;
  date: string;
  category: MemoryCategoryId;
  note?: string;
  tilt?: number;
  aspect?: "portrait" | "square" | "landscape";
  isFavorite?: boolean;
  createdAt: number;
}

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  caption: string;
  photoSrc: string;
  location?: string;
  createdAt: number;
}

export interface LoveLetter {
  id: string;
  title: string;
  recipient: string;
  sender: string;
  date: string;
  message: string;
  sealLabel: string;
  paperTint: "blush" | "cream" | "rose";
  createdAt: number;
}

export interface SecretMemory {
  id: string;
  title: string;
  date: string;
  caption: string;
  photoSrc: string;
  whisper: string;
}

export interface ScrapbookData {
  photos: MemoryPhoto[];
  timeline: TimelineEntry[];
  letters: LoveLetter[];
  secretUnlocked: boolean;
  secretNote: string;
  secretMemories: SecretMemory[];
  dineshPhotoSrc?: string;
}
