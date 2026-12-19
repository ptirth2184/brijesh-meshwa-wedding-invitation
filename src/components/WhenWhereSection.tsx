"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING } from "@/data/wedding";
import { LotusDivider, SmallHeartFlourish } from "./Emblems";
import { useLanguage } from "./LanguageContext";

export function WhenWhereSection() {
  const { t } = useLanguage();
  return (
    <section
      id="when-where"
      className="paper-grain relative py-20 sm:py-28 overflow-hidden"
    >
      {/* Gently swaying botanical floral accent on left edge */}
      <motion.img
        src="/images/blossom-branch.png"
        alt=""
        aria-hidden="true"
        animate={{ rotate: [0, -1.6, 1.2, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "top left" }}
        className="pointer-events-none select-none absolute top-10 -left-16 w-52 sm:w-72 opacity-80"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <p className="font-ui text-[10px] sm:text-[11px] font-medium tracking-[0.32em] uppercase text-[#8a7467] mb-2">
            {t.whenWhereKicker}
          </p>
          <h2 className="font-script text-5xl sm:text-6xl text-[#5e2930] leading-tight">
            {t.whenWhereTitle}
          </h2>
          <SmallHeartFlourish className="mt-3" />
        </motion.div>

        {/* 2x2 Elevated Ivory Letterpress Event Cards with Staggered Reveal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
          {WEDDING.events.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.18 }}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{
                duration: 0.75,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="stationery-frame flex flex-col items-center justify-between px-7 py-9 text-center shadow-[0_12px_32px_rgba(94,41,48,0.06)] transition-shadow duration-300 hover:shadow-[0_22px_48px_rgba(94,41,48,0.12)]"
            >
              <div>
                <h3 className="font-script text-4xl text-[#5e2930] leading-tight mb-3">
                  {event.title}
                </h3>

                <p className="font-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#5c4f49]">
                  {event.dateLabel}
                </p>
                <p className="font-ui text-[10px] tracking-[0.2em] uppercase text-[#8a7467] mt-1 mb-4">
                  {event.timeLabel}
                </p>

                <p className="font-serif-editorial italic text-base text-[#5e2930]/90 mb-3">
                  {t.dressCodeLabel}: {event.dressCode}
                </p>

                <p className="font-serif-editorial text-sm sm:text-[15px] text-[#6d5f58] max-w-xs mx-auto leading-relaxed">
                  {event.note}
                </p>
              </div>

              <div className="mt-5 pt-3">
                <a
                  href={event.venueUrl}
                  className="font-serif-editorial text-sm underline underline-offset-4 decoration-[#b89246]/70 text-[#5e2930] hover:text-[#b5544d] transition-colors"
                >
                  {event.venue}
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <LotusDivider className="mt-14" />
        </motion.div>
      </div>
    </section>
  );
}
