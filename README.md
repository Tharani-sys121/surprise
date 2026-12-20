# My Little World 🎀 — Personal Memories Digital Scrapbook

A dreamy, pink-and-white digital scrapbook built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Features

- **Welcome Page**: Animated entrance with floating pink hearts, fluttering butterflies, and tilted Polaroid previews.
- **Our Memories & Automatic Slideshow**: Six curated chapters (*Beautiful Moments*, *Crazy Memories*, *Favourite Pictures*, *Unforgettable Days*, *Little Happiness*, *Forever Memories*) paired with a dreamy auto-playing photo slideshow.
- **Pinterest-Style Polaroid Gallery**: Responsive masonry layout with washi-tape Polaroid frames, category filters, search, full-screen lightbox viewer, and persistent photo upload, replacement, caption/date editing, and deletion.
- **Memory Timeline**: Vertical animated pink-ribbon timeline with heart milestone nodes and custom milestone creation.
- **Love Letters / Messages**: Animated wax-sealed envelopes that reveal lined handwritten letters—editable in place, plus ability to compose & seal new envelopes.
- **Special Surprise & Secret Vault**: Confetti-style shower of hearts and blossoms plus a passcode-protected secret memory vault (`love` / `forever` or quick golden key unlock).
- **Dreamy Music Player**: Built-in Web Audio API music-box & chime synthesizer with play/pause, volume control, and custom `.mp3` upload support.
- **Persistent Storage**: Automatically saves uploaded photos, edits, letters, timeline entries, and vault state in browser **IndexedDB** (with `localStorage` fallback).

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`) and deploy.
