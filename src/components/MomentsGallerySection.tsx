"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { WEDDING } from "@/data/wedding";
import { LotusDivider, SmallHeartFlourish } from "./Emblems";

export function MomentsGallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = WEDDING.gallery;

  useEffect(() => {
    if (activeIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((i) => (i === null ? 0 : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) =>
          i === null ? 0 : (i - 1 + items.length) % items.length
        );
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, items.length]);

  return (
    <section
      id="moments"
      className="paper-grain relative py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle botanical corner accent */}
      <motion.img
        src="/images/blossom-branch.png"
        alt=""
        aria-hidden="true"
        animate={{ rotate: [0, 1.4, -1.2, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "top right" }}
        className="pointer-events-none select-none absolute -top-6 -right-12 w-52 sm:w-72 opacity-75 -scale-x-100"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <p className="font-ui text-[10px] sm:text-[11px] font-medium tracking-[0.32em] uppercase text-[#8a7467] mb-2">
            Our Story In Frames
          </p>
          <h2 className="font-script text-5xl sm:text-6xl text-[#5e2930] leading-tight">
            Moments Together
          </h2>
          <SmallHeartFlourish className="mt-3" />
        </motion.div>

        {/* Editorial Polaroid Collage Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 items-start">
          {items.map((photo, idx) => {
            const isWide = photo.aspect === "landscape";
            return (
              <motion.figure
                key={photo.src}
                initial={{ opacity: 0, y: 28, rotate: photo.tilt * 1.4 }}
                whileInView={{ opacity: 1, y: 0, rotate: photo.tilt }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ rotate: 0, y: -8, scale: 1.03, zIndex: 20 }}
                transition={{
                  duration: 0.75,
                  delay: (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActiveIndex(idx)}
                className={`group relative bg-[#fffdf8] p-2.5 pb-6 border border-[#e3d7c3] shadow-[0_14px_34px_rgba(62,38,24,0.12)] cursor-pointer transition-shadow hover:shadow-[0_24px_48px_rgba(62,38,24,0.2)] ${
                  isWide ? "sm:col-span-2" : ""
                }`}
              >
                <div
                  className={`w-full overflow-hidden bg-[#f4ece0] ${
                    isWide ? "aspect-[16/10]" : "aspect-[4/5]"
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 sepia-[5%]"
                  />
                </div>
                <figcaption className="mt-3 px-1 text-center font-serif-editorial italic text-base text-[#5e2930]">
                  {photo.caption}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>

        <LotusDivider className="mt-14" />
      </div>

      {/* Interactive Full-Screen Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231312]/90 backdrop-blur-sm p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery viewer"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo"
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#f5e6c8]/45 text-[#fbf7ee] hover:bg-[#fbf7ee]/15 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex - 1 + items.length) % items.length);
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#f5e6c8]/40 text-[#fbf7ee] hover:bg-[#fbf7ee]/15 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.figure
              key={items[activeIndex].src}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[88vh] flex flex-col items-center bg-[#fffdf8] p-2.5 sm:p-3.5 pb-5 shadow-2xl border border-[#e3d7c3]"
            >
              <img
                src={items[activeIndex].src}
                alt={items[activeIndex].caption}
                className="max-h-[72vh] w-auto object-contain"
              />
              <figcaption className="mt-3 font-serif-editorial italic text-lg sm:text-xl text-[#5e2930]">
                {items[activeIndex].caption}
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % items.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#f5e6c8]/40 text-[#fbf7ee] hover:bg-[#fbf7ee]/15 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
