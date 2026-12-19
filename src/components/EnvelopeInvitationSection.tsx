"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail } from "lucide-react";
import { WEDDING } from "@/data/wedding";
import { useLanguage } from "./LanguageContext";

export function EnvelopeInvitationSection() {
  const { t, guestName } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  // Scroll-linked physical paper-craft reveal: card slides smoothly out of the envelope
  const cardY = useTransform(scrollYProgress, [0, 1], [58, -22]);
  const polaroidRotate = useTransform(scrollYProgress, [0, 1], [-14, -6]);
  const polaroidY = useTransform(scrollYProgress, [0, 1], [36, 0]);

  return (
    <section
      ref={sectionRef}
      aria-label="You're Invited"
      className="parchment-band relative py-24 sm:py-32 border-y border-[#b89246]/25 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 flex flex-col items-center">
        {/* Tactile Layered Envelope + Lace Card + Polaroid Composition */}
        <div className="relative w-full max-w-[660px] pt-28 sm:pt-32 pb-8 flex items-end justify-center">
          {/* Tilted Polaroid Keepsake Clipped on Left with Scroll Tilt */}
          <motion.figure
            style={{ rotate: polaroidRotate, y: polaroidY }}
            whileHover={{ rotate: 0, scale: 1.05, zIndex: 30 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="hidden sm:block absolute left-0 bottom-10 z-20 w-44 bg-[#fffdf8] p-2.5 pb-8 shadow-[0_14px_30px_rgba(62,38,24,0.18)] border border-[#e3d7c3] cursor-pointer will-change-transform"
          >
            <div className="w-full aspect-[4/5] overflow-hidden bg-[#f7f0e2]">
              <img
                src={WEDDING.polaroidPhotoUrl}
                alt="Brijesh and Meshwa"
                className="w-full h-full object-cover object-top sepia-[8%] contrast-[1.03]"
              />
            </div>
            <figcaption className="mt-2 text-center font-script text-xl text-[#5e2930]">
              {WEDDING.groom.firstName} &amp; {WEDDING.bride.firstName}
            </figcaption>
          </motion.figure>

          {/* Back Envelope Pocket Flap */}
          <div className="relative w-full max-w-[440px] sm:ml-20">
            <div
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-[92%] h-32 bg-[#be9243] shadow-inner"
              style={{
                clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
              }}
              aria-hidden="true"
            />

            {/* Emerging Lace-Bordered White Invitation Card (scroll-linked) */}
            <motion.div
              style={{ y: cardY }}
              className="lace-edge relative z-10 mx-auto w-[86%] px-7 pt-9 pb-14 text-center shadow-[0_12px_28px_rgba(58,34,18,0.16)] will-change-transform"
            >
              <h2 className="font-script text-4xl sm:text-5xl text-[#5e2930] mb-2">
                {t.youreInvited}
              </h2>

              {guestName && (
                <p className="font-serif-editorial italic text-base text-[#8f3e38] mb-1">
                  {t.dearPrefix} {guestName},
                </p>
              )}

              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="my-3 flex items-center justify-center text-[#b54552]"
              >
                <Mail className="w-5 h-5" strokeWidth={1.35} aria-hidden="true" />
              </motion.div>

              <p className="font-serif-editorial italic text-base sm:text-[17px] leading-relaxed text-[#4f433d]">
                {WEDDING.envelopeNote}
              </p>

              <p className="mt-4 font-display text-[10px] tracking-[0.26em] uppercase text-[#b89246]">
                {WEDDING.date.fullOrdinal}
              </p>
            </motion.div>

            {/* Front Golden-Ochre Envelope Body */}
            <div className="relative z-20 -mt-12 h-32 sm:h-36 w-full overflow-hidden rounded-b-sm bg-gradient-to-b from-[#d1a758] to-[#b88b3d] shadow-[0_18px_36px_rgba(62,38,24,0.22)] border border-[#9f7630]/45">
              <div
                className="absolute inset-0 bg-[#c49746]/55"
                style={{
                  clipPath: "polygon(0 0, 50% 56%, 0 100%)",
                }}
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-[#b38538]/45"
                style={{
                  clipPath: "polygon(100% 0, 50% 56%, 100% 100%)",
                }}
                aria-hidden="true"
              />

              {/* Satin Ivory Ribbon Bow & Pearl Centerpiece with subtle breathe */}
              <motion.div
                animate={{ scale: [1, 1.045, 1] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                aria-hidden="true"
              >
                <span className="h-7 w-12 -mr-2 rounded-full bg-[#fffdf7] shadow-[0_4px_10px_rgba(58,34,18,0.18)] border border-[#e6dcc8] -rotate-12" />
                <span className="relative z-10 h-5 w-5 rounded-full bg-gradient-to-br from-[#ffffff] via-[#f7f0e2] to-[#dfd2b8] shadow-[0_2px_6px_rgba(0,0,0,0.2)] border border-[#e2d5bd]" />
                <span className="h-7 w-12 -ml-2 rounded-full bg-[#fffdf7] shadow-[0_4px_10px_rgba(58,34,18,0.18)] border border-[#e6dcc8] rotate-12" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mobile Polaroid View */}
        <motion.figure
          initial={{ opacity: 0, rotate: -6, y: 16 }}
          whileInView={{ opacity: 1, rotate: -2, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="sm:hidden mt-4 w-48 bg-[#fffdf8] p-2.5 pb-7 shadow-[0_10px_24px_rgba(62,38,24,0.14)] border border-[#e3d7c3]"
        >
          <div className="w-full aspect-[4/5] overflow-hidden bg-[#f7f0e2]">
            <img
              src={WEDDING.polaroidPhotoUrl}
              alt="Brijesh and Meshwa"
              className="w-full h-full object-cover object-top sepia-[8%] contrast-[1.03]"
            />
          </div>
          <figcaption className="mt-2 text-center font-script text-xl text-[#5e2930]">
            {WEDDING.groom.firstName} &amp; {WEDDING.bride.firstName}
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
