"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, ExternalLink } from "lucide-react";
import { WEDDING } from "@/data/wedding";
import { SmallHeartFlourish } from "./Emblems";
import { useLanguage } from "./LanguageContext";

const PALETTE_SWATCHES = [
  { name: "Ivory", hex: "#F7F1E5" },
  { name: "Rose Blush", hex: "#D97A8E" },
  { name: "Antique Gold", hex: "#C59B38" },
  { name: "Terracotta", hex: "#B5544D" },
  { name: "Royal Maroon", hex: "#5E2930" },
];

export function HowToReachSection() {
  const { t } = useLanguage();
  return (
    <section
      id="how-to-reach"
      className="paper-grain relative py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-ui text-[10px] sm:text-[11px] font-medium tracking-[0.32em] uppercase text-[#8a7467] mb-2">
            {t.venueKicker}
          </p>
          <h2 className="font-script text-5xl sm:text-6xl text-[#5e2930] leading-tight">
            {t.howToReachTitle}
          </h2>
          <SmallHeartFlourish className="mt-3 mb-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="stationery-frame overflow-hidden shadow-[0_14px_40px_rgba(94,41,48,0.06)]"
        >
          <div className="px-6 py-9 sm:px-10 sm:py-10 flex flex-col items-center gap-2.5">
            <div className="flex items-center justify-center gap-2 text-[#5e2930]">
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex"
              >
                <MapPin className="w-4 h-4 text-[#b5544d]" strokeWidth={1.6} aria-hidden="true" />
              </motion.span>
              <h3 className="font-serif-editorial text-xl sm:text-2xl font-medium">
                {WEDDING.venue.name}
              </h3>
            </div>

            <p className="font-serif-editorial text-base text-[#665952]">
              {WEDDING.venue.address}
            </p>

            {WEDDING.venue.phone && (
              <div className="flex items-center justify-center gap-2 text-sm text-[#786860] mt-0.5">
                <Phone className="w-3.5 h-3.5 text-[#b89246]" strokeWidth={1.6} aria-hidden="true" />
                <span className="font-ui text-xs tracking-[0.06em]">
                  {WEDDING.venue.phone}
                </span>
              </div>
            )}

            <motion.a
              href={WEDDING.venue.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-3 inline-flex items-center gap-1.5 font-ui text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5e2930] underline underline-offset-4 decoration-[#b89246] hover:text-[#b5544d] transition-colors"
            >
              {t.getDirections}
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            </motion.a>

            <p className="mt-2 max-w-lg font-serif-editorial italic text-sm sm:text-base text-[#7c6d65]">
              {WEDDING.venue.note}
            </p>

            {/* Subtle Royal Dress Code Palette Swatches */}
            <div className="mt-5 pt-4 border-t border-[#b89246]/25 w-full max-w-md flex flex-col items-center gap-2.5">
              <p className="font-ui text-[9px] font-semibold tracking-[0.24em] uppercase text-[#8a7467]">
                {t.travelTitle}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {PALETTE_SWATCHES.map((s) => (
                  <div key={s.name} className="flex items-center gap-1.5">
                    <span
                      className="h-4 w-4 rounded-full border border-[#b89246]/50"
                      style={{ backgroundColor: s.hex }}
                      aria-hidden="true"
                    />
                    <span className="font-ui text-[10px] text-[#685b55]">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Embedded Sepia-Toned Map Preview */}
          <motion.div
            initial={{ opacity: 0.5 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative h-64 sm:h-80 w-full border-t border-[#b89246]/30 bg-[#ece2d1]"
          >
            <iframe
              title="Wedding venue map preview"
              src={WEDDING.venue.mapEmbedUrl}
              className="h-full w-full grayscale-[35%] sepia-[22%] contrast-[0.95] opacity-90"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
