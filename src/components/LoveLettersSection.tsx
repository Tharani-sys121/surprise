"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Edit3, Heart, Mail, MailOpen, Plus, Trash2, X } from "lucide-react";
import { LoveLetter } from "@/types/scrapbook";
import { BlossomSvg, BowSvg, RibbonDivider } from "./DreamyDecorations";

interface LoveLettersSectionProps {
  letters: LoveLetter[];
  onAddLetter: (letter: Omit<LoveLetter, "id" | "createdAt">) => void;
  onUpdateLetter: (id: string, updates: Partial<LoveLetter>) => void;
  onDeleteLetter: (id: string) => void;
}

export function LoveLettersSection({
  letters,
  onAddLetter,
  onUpdateLetter,
  onDeleteLetter,
}: LoveLettersSectionProps) {
  const [openLetterId, setOpenLetterId] = useState<string | null>(null);
  const [editingLetterId, setEditingLetterId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState({
    title: "",
    recipient: "",
    message: "",
    sender: "",
  });

  // New Letter Modal
  const [composeOpen, setComposeOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newRecipient, setNewRecipient] = useState("");
  const [newSender, setNewSender] = useState("With love ♡");
  const [newDate, setNewDate] = useState("Today");
  const [newMessage, setNewMessage] = useState("");

  const activeLetter = letters.find((l) => l.id === openLetterId) ?? null;

  const openEnvelope = (letter: LoveLetter) => {
    setOpenLetterId(letter.id);
    setEditingLetterId(null);
  };

  const startEditing = (letter: LoveLetter) => {
    setEditingLetterId(letter.id);
    setEditDraft({
      title: letter.title,
      recipient: letter.recipient,
      message: letter.message,
      sender: letter.sender,
    });
  };

  const saveEdit = () => {
    if (!editingLetterId) return;
    onUpdateLetter(editingLetterId, {
      title: editDraft.title.trim() || "A Little Note",
      recipient: editDraft.recipient.trim() || "Dear You",
      message: editDraft.message.trim(),
      sender: editDraft.sender.trim() || "Always ♡",
    });
    setEditingLetterId(null);
  };

  const handleCreateLetter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMessage.trim()) return;
    onAddLetter({
      title: newTitle.trim(),
      recipient: newRecipient.trim() || "My Favorite Person",
      sender: newSender.trim() || "With love ♡",
      date: newDate.trim() || "Today",
      message: newMessage.trim(),
      sealLabel: "♡",
      paperTint: letters.length % 2 === 0 ? "blush" : "cream",
    });
    setNewTitle("");
    setNewRecipient("");
    setNewMessage("");
    setComposeOpen(false);
  };

  return (
    <section id="letters" className="relative py-20 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <RibbonDivider label="Kadithangal" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-[#B84877]">
            Pink Wax &amp; Ribbon-la Seal Panna Kadithangal
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#7D485F]">
            Entha envelope-ah venumnaalum touch panni open pannu, handwritten note-ah padi, illatti pudhusa edit &amp; ezhuthu!
          </p>
          <button
            type="button"
            onClick={() => setComposeOpen(true)}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F8BFD4] to-[#E98BAF] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:shadow-md transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Pudhu Kaditham Ezhuthu
          </button>
        </motion.div>

        {/* Animated Envelopes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {letters.map((letter, idx) => {
            const isOpen = openLetterId === letter.id;
            return (
              <motion.div
                key={letter.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.08 }}
                className="relative"
              >
                <motion.button
                  type="button"
                  onClick={() => openEnvelope(letter)}
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative w-full text-left rounded-[1.75rem] bg-gradient-to-br from-[#FFFFFF] via-[#FFF0F5] to-[#FFD6E5] p-6 pt-12 border-2 border-[#F8BFD4] shadow-[0_16px_40px_-15px_rgba(233,139,175,0.45)] overflow-hidden cursor-pointer"
                >
                  {/* Envelope Triangular Flap SVG */}
                  <svg
                    viewBox="0 0 400 110"
                    preserveAspectRatio="none"
                    className="absolute top-0 left-0 w-full h-24 pointer-events-none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 0 L200 88 L400 0 Z"
                      fill="#FFE6F0"
                      stroke="#F8BFD4"
                      strokeWidth="2"
                      className="transition-transform duration-500 origin-top group-hover:scale-y-90"
                    />
                  </svg>

                  {/* Wax Seal */}
                  <div className="relative z-10 mx-auto -mt-3 mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#E98BAF] to-[#C85C87] text-white shadow-md border-2 border-white/80 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <span className="text-lg">{letter.sealLabel}</span>
                  </div>

                  <div className="text-center space-y-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#C85C87]">
                      {isOpen ? (
                        <MailOpen className="w-3.5 h-3.5" />
                      ) : (
                        <Mail className="w-3.5 h-3.5" />
                      )}
                      {letter.date}
                    </span>
                    <h3 className="font-script text-2xl font-bold text-[#4F2035] leading-snug">
                      {letter.title}
                    </h3>
                    <p className="font-handwriting text-lg text-[#7D485F]">
                      To: {letter.recipient}
                    </p>
                    <p className="pt-2 text-xs font-semibold text-[#C85C87] group-hover:underline">
                      Click panni envelope-ah thora →
                    </p>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Opened Handwritten Letter Modal */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenLetterId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#4F2035]/45 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ y: 60, scale: 0.9, opacity: 0, rotateX: 18 }}
              animate={{ y: 0, scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ y: 40, scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-[2rem] bg-gradient-to-b from-[#FFFDFD] to-[#FFF0F5] p-6 sm:p-10 shadow-2xl border-2 border-[#F8BFD4] max-h-[90vh] overflow-y-auto"
            >
              {/* Decorative Bow & Blossoms */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2">
                <BowSvg className="w-10 h-6" />
              </div>
              <div className="absolute top-5 left-5 opacity-70 pointer-events-none">
                <BlossomSvg className="w-7 h-7" />
              </div>

              <button
                type="button"
                onClick={() => setOpenLetterId(null)}
                aria-label="Close letter"
                className="absolute top-4 right-4 rounded-full p-2 bg-white/80 text-[#8B556D] hover:bg-[#FFD6E5] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {editingLetterId === activeLetter.id ? (
                <div className="mt-6 space-y-4">
                  <h3 className="font-script text-3xl text-[#B84877]">
                    Handwritten Note-ah Edit Pannu
                  </h3>
                  <input
                    type="text"
                    value={editDraft.title}
                    onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })}
                    placeholder="Kaditham title"
                    className="w-full rounded-xl border border-[#F8BFD4] bg-white px-4 py-2 text-sm text-[#4F2035]"
                  />
                  <input
                    type="text"
                    value={editDraft.recipient}
                    onChange={(e) => setEditDraft({ ...editDraft, recipient: e.target.value })}
                    placeholder="Yaarukku (Recipient)"
                    className="w-full rounded-xl border border-[#F8BFD4] bg-white px-4 py-2 text-sm text-[#4F2035]"
                  />
                  <textarea
                    rows={6}
                    value={editDraft.message}
                    onChange={(e) => setEditDraft({ ...editDraft, message: e.target.value })}
                    placeholder="Unnoda manasula irukkuratha ezhuthu..."
                    className="w-full rounded-xl border border-[#F8BFD4] bg-white px-4 py-3 font-handwriting text-xl text-[#4F2035]"
                  />
                  <input
                    type="text"
                    value={editDraft.sender}
                    onChange={(e) => setEditDraft({ ...editDraft, sender: e.target.value })}
                    placeholder="Unnoda peyar / signature"
                    className="w-full rounded-xl border border-[#F8BFD4] bg-white px-4 py-2 text-sm text-[#4F2035]"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingLetterId(null)}
                      className="rounded-full px-4 py-2 text-xs font-semibold text-[#7D485F] cursor-pointer"
                    >
                      Vendaam
                    </button>
                    <button
                      type="button"
                      onClick={saveEdit}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E98BAF] px-5 py-2 text-xs font-bold text-white hover:bg-[#C85C87] cursor-pointer"
                    >
                      <Check className="w-4 h-4" /> Save Pannu
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#C85C87] mb-2">
                    <span>{activeLetter.date}</span>
                    <Heart className="w-4 h-4 fill-[#FFD6E5] text-[#E98BAF]" />
                  </div>

                  <h3 className="font-script text-3xl sm:text-4xl font-bold text-[#B84877] mb-4">
                    {activeLetter.title}
                  </h3>

                  <div className="letter-lined rounded-2xl bg-white/80 p-5 sm:p-6 border border-[#FFE4EE] shadow-inner">
                    <p className="font-handwriting text-2xl text-[#C85C87] mb-2">
                      Anbaana {activeLetter.recipient},
                    </p>
                    <p className="font-handwriting text-2xl sm:text-[26px] text-[#4F2035] whitespace-pre-line">
                      {activeLetter.message}
                    </p>
                    <p className="mt-6 font-handwriting text-2xl text-right text-[#B84877]">
                      {activeLetter.sender}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => startEditing(activeLetter)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F5] border border-[#F8BFD4] px-4 py-2 text-xs font-bold text-[#B84877] hover:bg-[#FFD6E5] transition cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Message Edit Pannu
                    </button>

                    {letters.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteLetter(activeLetter.id);
                          setOpenLetterId(null);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#A0647F] hover:text-[#C85C87] hover:bg-[#FFF0F5] transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Envelope Delete Pannu
                      </button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compose New Letter Modal */}
      <AnimatePresence>
        {composeOpen && (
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
              className="w-full max-w-lg rounded-[2rem] bg-white p-6 shadow-2xl border-2 border-[#FFD6E5]"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-script text-3xl font-bold text-[#B84877]">
                  Pudhu Kaditham Seal Pannu
                </h3>
                <button
                  type="button"
                  onClick={() => setComposeOpen(false)}
                  className="rounded-full p-1 hover:bg-[#FFF0F5] text-[#8B556D] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateLetter} className="space-y-3.5">
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Envelope title *"
                  className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-4 py-2.5 text-sm text-[#4F2035]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newRecipient}
                    onChange={(e) => setNewRecipient(e.target.value)}
                    placeholder="Yaarukku (e.g., Dear Dinesh)"
                    className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3.5 py-2 text-sm text-[#4F2035]"
                  />
                  <input
                    type="text"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    placeholder="Thethi"
                    className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-3.5 py-2 text-sm text-[#4F2035]"
                  />
                </div>
                <textarea
                  rows={5}
                  required
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Unnoda anbaana message-ah inga ezhuthu... *"
                  className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-4 py-3 font-handwriting text-xl text-[#4F2035]"
                />
                <input
                  type="text"
                  value={newSender}
                  onChange={(e) => setNewSender(e.target.value)}
                  placeholder="Unnoda signature..."
                  className="w-full rounded-xl border border-[#F8BFD4] bg-[#FFF7FA] px-4 py-2 text-sm text-[#4F2035]"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setComposeOpen(false)}
                    className="rounded-full px-4 py-2 text-xs font-semibold text-[#7D485F] cursor-pointer"
                  >
                    Vendaam
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-gradient-to-r from-[#E98BAF] to-[#C85C87] px-6 py-2 text-xs font-bold text-white shadow-sm cursor-pointer"
                  >
                    Envelope Seal Pannu 🎀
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
