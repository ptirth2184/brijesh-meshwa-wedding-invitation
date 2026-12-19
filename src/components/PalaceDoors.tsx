"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WEDDING } from "@/data/wedding";

interface PalaceDoorsProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function PalaceDoors({ isOpen, onOpen }: PalaceDoorsProps) {
  const [removed, setRemoved] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "";
      const t = setTimeout(() => setRemoved(true), 1250);
      return () => clearTimeout(t);
    } else {
      setRemoved(false);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (removed) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
        style={{ perspective: "1800px" }}
        aria-modal="true"
        role="dialog"
        aria-label="Open Wedding Invitation"
      >
        {/* Subtle dark stone framing underneath as doors swing open */}
        <motion.div
          initial={{ opacity: 0.7 }}
          animate={{ opacity: isOpen ? 0 : 0.7 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-[#2a1210] pointer-events-none"
        />

        {/* Left Door Leaf */}
        <motion.div
          initial={{ rotateY: 0 }}
          animate={{ rotateY: isOpen ? -98 : 0 }}
          transition={{ duration: 1.15, ease: [0.42, 0, 0.16, 1] }}
          style={{
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
            backgroundImage: "url('/images/palace-door-leaf.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="relative h-full w-1/2 border-r border-[#3b1915]/70 shadow-[inset_-12px_0_32px_rgba(32,12,10,0.42)]"
        >
          <div className="absolute inset-0 bg-gradient-to-l from-[#2b100e]/35 via-transparent to-[#2b100e]/25 pointer-events-none" />
        </motion.div>

        {/* Right Door Leaf (mirrored for authentic symmetry) */}
        <motion.div
          initial={{ rotateY: 0 }}
          animate={{ rotateY: isOpen ? 98 : 0 }}
          transition={{ duration: 1.15, ease: [0.42, 0, 0.16, 1] }}
          style={{
            transformOrigin: "right center",
            transformStyle: "preserve-3d",
          }}
          className="relative h-full w-1/2 overflow-hidden border-l border-[#3b1915]/70 shadow-[inset_12px_0_32px_rgba(32,12,10,0.42)]"
        >
          <div
            className="h-full w-full -scale-x-100"
            style={{
              backgroundImage: "url('/images/palace-door-leaf.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2b100e]/35 via-transparent to-[#2b100e]/25 pointer-events-none" />
        </motion.div>

        {/* Subtle antique brass vertical arch frame overlay at top */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpen ? 0 : 1 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#2b110f]/75 to-transparent flex flex-col items-center justify-center"
        >
          <p className="font-display text-[11px] sm:text-xs tracking-[0.34em] text-[#ecd49d] uppercase drop-shadow">
            {WEDDING.groom.firstName} &amp; {WEDDING.bride.firstName}
          </p>
        </motion.div>

        {/* Center Antique Brass Seal Button */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{
            opacity: isOpen ? 0 : 1,
            scale: isOpen ? 0.88 : 1,
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4"
        >
          <button
            type="button"
            onClick={onOpen}
            className="brass-seal pointer-events-auto group relative flex h-32 w-32 sm:h-36 sm:w-36 flex-col items-center justify-center rounded-full border-2 border-[#f2e2b6]/80 text-[#3b1c12] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2e2b6] cursor-pointer"
          >
            <span className="absolute inset-2 rounded-full border border-[#5a3c16]/45 border-dashed pointer-events-none" />
            <span className="font-display text-[10px] tracking-[0.26em] uppercase text-[#5a3418] mb-1">
              {WEDDING.date.shortNumeric}
            </span>
            <span className="font-display text-xs sm:text-[13px] font-semibold tracking-[0.2em] uppercase leading-snug text-center">
              Open
              <br />
              Invite
            </span>
          </button>

          <p className="mt-5 font-serif-editorial italic text-sm sm:text-base text-[#fbf7ee]/90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
            Tap the seal to enter
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
