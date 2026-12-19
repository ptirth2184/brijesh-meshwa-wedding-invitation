"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarPlus, Download } from "lucide-react";
import { WEDDING } from "@/data/wedding";
import { SmallHeartFlourish } from "./Emblems";
import { CountdownStrip } from "./CountdownStrip";
import { useLanguage } from "./LanguageContext";
import {
  buildGoogleCalendarUrl,
  downloadIcsFile,
  MAIN_WEDDING_CALENDAR_EVENT,
} from "@/lib/calendar";

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export function SaveTheDateSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  // Accurately build calendar grid for December 2027 (Dec 1, 2027 is Wednesday = index 3)
  const firstDayOffset = new Date(WEDDING.date.year, WEDDING.date.monthIndex, 1).getDay();
  const daysInMonth = new Date(WEDDING.date.year, WEDDING.date.monthIndex + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDayOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <section
      ref={sectionRef}
      id="save-the-date"
      className="parchment-band relative py-20 sm:py-28 border-y border-[#b89246]/25 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-ui text-[10px] sm:text-[11px] font-medium tracking-[0.32em] uppercase text-[#8a7467] mb-2">
            {t.saveDateKicker}
          </p>
          <h2 className="font-script text-5xl sm:text-6xl text-[#5e2930] leading-tight">
            {t.saveDateTitle}
          </h2>
          <SmallHeartFlourish className="mt-3 mb-10" />
        </motion.div>

        {/* Ornate Pearl & Swan Oval Frame with Scroll Parallax */}
        <motion.div
          style={{ y: frameY }}
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[360px] sm:max-w-[460px] md:max-w-[500px] aspect-[3/4] flex items-center justify-center will-change-transform"
        >
          <img
            src="/images/swan-oval-frame.png"
            alt="Antique gold oval frame with twin swans"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
          />

          {/* Calendar Content Sized Generously Inside the Oval Above the Swans */}
          <div className="relative z-10 w-[58%] sm:w-[60%] -mt-[14%] px-1 flex flex-col justify-center">
            <p className="font-display text-sm sm:text-lg tracking-[0.26em] uppercase text-[#5e2930] mb-0.5">
              {WEDDING.date.monthName}
            </p>
            <p className="font-ui text-[10px] sm:text-xs tracking-[0.3em] text-[#8a7467] mb-3 sm:mb-5">
              {WEDDING.date.year}
            </p>

            <div className="grid grid-cols-7 gap-y-2.5 sm:gap-y-3.5 gap-x-0.5 sm:gap-x-1.5 text-center">
              {WEEKDAYS.map((day) => (
                <span
                  key={day}
                  className="font-ui text-[8px] sm:text-[10px] font-semibold tracking-[0.06em] text-[#9b7e57]"
                >
                  {day}
                </span>
              ))}

              {cells.map((day, idx) => {
                if (day === null) {
                  return <span key={`empty-${idx}`} />;
                }

                const isWeddingDay = day === WEDDING.date.dayNumber;

                return (
                  <motion.div
                    key={day}
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.35,
                      delay: 0.014 * idx,
                      ease: "easeOut",
                    }}
                    className="relative flex items-center justify-center h-7 sm:h-9"
                  >
                    {isWeddingDay ? (
                      <motion.span
                        animate={{ scale: [1, 1.14, 1, 1.09, 1] }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="relative inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9"
                        title="Wedding Day — 30 December 2027"
                      >
                        <svg
                          viewBox="0 0 32 30"
                          className="w-8 h-8 sm:w-9 sm:h-9 text-[#b54552] drop-shadow-[0_2px_4px_rgba(181,69,82,0.28)]"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M16 28.5C16 28.5 2 19.6 2 9.9C2 5.1 5.7 1.5 10.1 1.5C12.8 1.5 15 3 16 5.1C17 3 19.2 1.5 21.9 1.5C26.3 1.5 30 5.1 30 9.9C30 19.6 16 28.5 16 28.5Z" />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center pb-0.5 font-ui text-[10px] sm:text-xs font-bold text-[#fffdf8]">
                          {day}
                        </span>
                      </motion.span>
                    ) : (
                      <span className="font-serif-editorial text-sm sm:text-lg text-[#4b403b]">
                        {day}
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-6 font-serif-editorial italic text-lg sm:text-xl text-[#5e2930]"
        >
          {WEDDING.date.dayOfWeek}, {WEDDING.date.fullOrdinal}
        </motion.p>

        <CountdownStrip />

        {/* Add to Calendar Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={buildGoogleCalendarUrl(MAIN_WEDDING_CALENDAR_EVENT)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#b89246] bg-[#5e2930] px-5 py-2.5 font-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#fbf7ee] hover:bg-[#461c22] transition-colors"
          >
            <CalendarPlus className="w-3.5 h-3.5" strokeWidth={1.7} />
            {t.addGoogleCal}
          </a>
          <button
            type="button"
            onClick={() => downloadIcsFile(MAIN_WEDDING_CALENDAR_EVENT)}
            className="inline-flex items-center gap-2 border border-[#5e2930]/60 bg-[#fffdf8] px-5 py-2.5 font-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#5e2930] hover:bg-[#5e2930] hover:text-[#fbf7ee] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" strokeWidth={1.7} />
            {t.downloadIcs}
          </button>
        </div>
      </div>
    </section>
  );
}
