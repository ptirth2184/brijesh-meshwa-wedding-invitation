"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { WEDDING } from "@/data/wedding";
import { useLanguage } from "./LanguageContext";

const GOLDEN_MOTES = [
  { left: "12%", top: "68%", size: 4, duration: 5.2, delay: 0.2 },
  { left: "24%", top: "76%", size: 3, duration: 6.4, delay: 1.1 },
  { left: "38%", top: "64%", size: 4, duration: 5.8, delay: 0.7 },
  { left: "58%", top: "72%", size: 3, duration: 6.8, delay: 1.8 },
  { left: "71%", top: "62%", size: 4, duration: 5.5, delay: 0.4 },
  { left: "84%", top: "74%", size: 3, duration: 6.2, delay: 1.4 },
];

export function SunsetHero() {
  const { t, guestName } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Smooth scroll-linked parallax for the twilight lake scene & typography
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-between overflow-hidden bg-[#462d38] text-[#fffdf8]"
    >
      {/* Painterly Udaipur Sunset Watercolor Background with Parallax */}
      <motion.div
        style={{
          y: bgY,
          scale: bgScale,
          backgroundImage: "url('/images/hero-sunset.jpg')",
        }}
        initial={{ scale: 1.08 }}
        animate={{ scale: 1.02 }}
        transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
        aria-hidden="true"
      />

      {/* Restrained atmospheric twilight scrim so ivory serif typography reads crisply */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#2f1c26]/70 via-[#3c2430]/44 to-[#2b1a22]/62"
        aria-hidden="true"
      />

      {/* Soft Floating Warm Gold Motes over the Twilight Lake */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {GOLDEN_MOTES.map((mote, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0.15, y: 0 }}
            animate={{
              opacity: [0.15, 0.72, 0.15],
              y: [0, -26, 0],
            }}
            transition={{
              duration: mote.duration,
              delay: mote.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
            }}
            className="absolute rounded-full bg-[#f5dfab]"
          />
        ))}
      </div>

      {/* Subtle delicate inner hairline frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="pointer-events-none absolute inset-4 sm:inset-6 border border-[#f5e6c8]/28"
        aria-hidden="true"
      />

      {/* Top Navigation Whisper */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-6 pt-16 sm:pt-9 flex items-center justify-center sm:justify-start gap-7 sm:gap-10 text-[#fbf4e4]">
        <a
          href="#couple"
          className="font-display text-[10px] sm:text-[11px] tracking-[0.24em] uppercase hover:text-[#edd6a4] transition-colors"
        >
          {t.navCouple}
        </a>
        <a
          href="#when-where"
          className="font-display text-[10px] sm:text-[11px] tracking-[0.24em] uppercase hover:text-[#edd6a4] transition-colors"
        >
          {t.navEvents}
        </a>
        <a
          href="#rsvp"
          className="font-display text-[10px] sm:text-[11px] tracking-[0.24em] uppercase border-b border-[#edd6a4]/70 pb-0.5 hover:text-[#edd6a4] transition-colors"
        >
          {t.navRsvp}
        </a>
      </header>

      {/* Center Invitation Stack with Scroll Parallax */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-2xl mx-auto px-6 py-12 text-center flex flex-col items-center will-change-transform"
      >
        {/* True-Transparent Hand-Drawn Ganesha Emblem with Gentle Float */}
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3.5"
        >
          <motion.img
            src="/images/ganesha-emblem.png"
            alt="Lord Ganesha wedding emblem"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-auto sm:w-20 object-contain drop-shadow-[0_2px_10px_rgba(245,222,168,0.28)] select-none"
          />
        </motion.div>

        {/* Sacred Devanagari Shloka */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mb-6 max-w-md"
        >
          <p className="font-devanagari text-xs sm:text-sm tracking-[0.06em] text-[#f5e7c9] mb-1">
            {WEDDING.shlokaHeading}
          </p>
          <p className="font-devanagari text-[11px] sm:text-xs leading-relaxed text-[#fbf7ee]/88">
            {WEDDING.shlokaLine}
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, letterSpacing: "0.34em" }}
          transition={{ duration: 1.1, delay: 0.45 }}
          className="font-display text-[10px] sm:text-[11px] uppercase text-[#f6ead0]/92 mb-2"
        >
          {t.togetherWith}
        </motion.p>

        {guestName && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-2 font-serif-editorial italic text-base sm:text-lg text-[#f0d8a2]"
          >
            {t.dearPrefix} {guestName},
          </motion.p>
        )}

        {/* Couple Names */}
        <motion.h1
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-[2.95rem] sm:text-[5rem] md:text-[5.75rem] leading-[1.08] text-[#fffdf8] drop-shadow-[0_3px_14px_rgba(32,14,18,0.45)]"
        >
          {WEDDING.groom.firstName}
          <span className="mx-2 sm:mx-4 text-[2.35rem] sm:text-[4rem] text-[#f0d8a2]">
            &amp;
          </span>
          {WEDDING.bride.firstName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.72 }}
          className="mt-3 font-serif-editorial italic text-lg sm:text-2xl text-[#fbf5e7]/95"
        >
          {t.inviteHero}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.95, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 pt-5 border-t border-[#f0d8a2]/45 w-60 sm:w-72"
        >
          <p className="font-display text-[11px] tracking-[0.32em] text-[#f0d8a2] uppercase">
            {WEDDING.date.dayOfWeek}
          </p>
          <p className="mt-1 font-display text-xl sm:text-2xl tracking-[0.16em] text-[#fffdf8]">
            {WEDDING.date.dayNumber} {WEDDING.date.monthName} {WEDDING.date.year}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.0 }}
          className="mt-8"
        >
          <motion.a
            href="#rsvp"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 border border-[#f0d8a2]/75 bg-[#381d25]/40 px-7 py-2.5 font-display text-[11px] tracking-[0.26em] uppercase text-[#fffdf8] backdrop-blur-[2px] transition-colors hover:bg-[#f0d8a2] hover:text-[#3d1c20]"
          >
            {t.kindlyRsvpBtn}
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Bottom Scroll Hint */}
      <div className="relative z-10 pb-8 flex flex-col items-center">
        <a
          href="#couple"
          aria-label="Scroll to The Couple section"
          className="flex flex-col items-center gap-1 text-[#fbf5e7]/80 hover:text-[#f0d8a2] transition-colors"
        >
          <span className="font-display text-[9px] tracking-[0.3em] uppercase">
            {t.scrollHint}
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce" strokeWidth={1.3} />
        </a>
      </div>
    </section>
  );
}
