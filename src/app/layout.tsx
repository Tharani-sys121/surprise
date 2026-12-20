import type { Metadata } from "next";
import "@fontsource/great-vibes/400.css";
import "@fontsource/dancing-script/500.css";
import "@fontsource/dancing-script/700.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/quicksand/400.css";
import "@fontsource/quicksand/500.css";
import "@fontsource/quicksand/600.css";
import "@fontsource/quicksand/700.css";
import "@fontsource/caveat/400.css";
import "@fontsource/caveat/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ennoda Chinna Ulagam 🎀 — Namba Memories Scrapbook",
  description:
    "Namba azhagaana memories, Polaroid moments, handwritten kadithangal, and Dinesh birthday wishes ellam serntha oru pink & white digital scrapbook.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen antialiased selection:bg-[#FFD6E5] selection:text-[#4F2035]">
        {children}
      </body>
    </html>
  );
}
