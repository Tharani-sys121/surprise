import { ScrapbookData } from "@/types/scrapbook";

const DB_NAME = "my-little-world-scrapbook";
const DB_VERSION = 1;
const STORE_NAME = "scrapbook_store";
const DATA_KEY = "scrapbook_data_v3_dinesh_photos";
const LS_FALLBACK_KEY = "my_little_world_scrapbook_fallback_v3_dinesh_photos";

function openScrapbookDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Failed to open IndexedDB"));
  });
}

export async function loadScrapbookData(defaultData: ScrapbookData): Promise<ScrapbookData> {
  if (typeof window === "undefined") return defaultData;

  try {
    const db = await openScrapbookDB();
    const result = await new Promise<ScrapbookData | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(DATA_KEY);
      req.onsuccess = () => resolve(req.result as ScrapbookData | undefined);
      req.onerror = () => reject(req.error);
    });
    db.close();

    if (result && Array.isArray(result.photos) && Array.isArray(result.letters)) {
      return result;
    }
  } catch {
    // Fall back to localStorage below
  }

  try {
    const raw = window.localStorage.getItem(LS_FALLBACK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ScrapbookData;
      if (parsed && Array.isArray(parsed.photos)) {
        return parsed;
      }
    }
  } catch {
    // Ignore parse/storage errors
  }

  return defaultData;
}

export async function saveScrapbookData(data: ScrapbookData): Promise<void> {
  if (typeof window === "undefined") return;

  try {
    const db = await openScrapbookDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(data, DATA_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    db.close();
  } catch {
    // Try localStorage if IndexedDB fails
    try {
      window.localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(data));
    } catch {
      // Storage quota exceeded or unavailable
    }
  }
}

export async function resetScrapbookData(defaultData: ScrapbookData): Promise<ScrapbookData> {
  await saveScrapbookData(defaultData);
  return defaultData;
}

export function fileToOptimizedDataUrl(file: File, maxDim = 1600, quality = 0.88): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file"));
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (!file.type.startsWith("image/") || file.type === "image/gif" || file.type === "image/svg+xml") {
        resolve(dataUrl);
        return;
      }

      const img = new window.Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
