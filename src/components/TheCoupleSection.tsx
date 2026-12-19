"use client";

import React from "react";
import { motion } from "framer-motion";
import { WEDDING } from "@/data/wedding";
import { MughalArchTop, SmallHeartFlourish } from "./Emblems";
import { useLanguage } from "./LanguageContext";

interface PersonCardProps {
  role: string;
  fullName: string;
  initials: string;
  parents: string;
  city: string;
  phone: string;
  bio: string;
  portraitUrl: string;
  direction: "left" | "right";
}

function CouplePortraitCard({
  role,
  fullName,
  initials,
  parents,
  city,
  phone,
  bio,
  portraitUrl,
  direction,
}: PersonCardProps) {
  const { t } = useLanguage();
  return (
    <motion.article
      initial={{ opacity: 0, x: direction === "left" ? -32 : 32, y: 14 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="stationery-frame px-7 py-10 sm:px-12 sm:py-12 text-center shadow-[0_14px_40px_rgba(94,41,48,0.05)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(94,41,48,0.1)]"
    >
      {/* Circular Gold-Ring Portrait Frame with Slowly Rotating Dashed Halo */}
      <div className="relative mx-auto mb-6 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-dashed border-[#b89246]/70"
          aria-hidden="true"
        />
        <div className="flex h-[calc(100%-10px)] w-[calc(100%-10px)] items-center justify-center rounded-full border border-[#b89246] p-1 bg-[#fbf7ee]">
          {portraitUrl ? (
            <img
              src={portraitUrl}
              alt={fullName}
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-[#b89246]/40 bg-[#f4ece0]">
              <span className="font-script text-3xl sm:text-4xl text-[#5e2930] leading-none">
                {initials}
              </span>
            </div>
          )}
        </div>
      </div>

      <p className="font-ui text-[10px] font-semibold tracking-[0.28em] uppercase text-[#b89246] mb-1.5">
        {role}
      </p>

      <h3 className="font-script text-4xl sm:text-[2.85rem] text-[#5e2930] leading-tight mb-3">
        {fullName}
      </h3>

      <p className="font-serif-editorial text-base sm:text-lg text-[#4c413d]">
        {parents}
      </p>
      <p className="font-serif-editorial text-sm sm:text-base text-[#7a6b63] mt-0.5">
        {t.fromPrefix} {city}
      </p>
      {phone && (
        <p className="font-ui text-xs tracking-[0.06em] text-[#8a7a71] mt-1">
          {phone}
        </p>
      )}

      <p className="mt-5 mx-auto max-w-md font-serif-editorial italic text-base sm:text-[1.1rem] leading-relaxed text-[#5c4f49]">
        &ldquo;{bio}&rdquo;
      </p>
    </motion.article>
  );
}

export function TheCoupleSection() {
  const { t } = useLanguage();
  return (
    <section
      id="couple"
      className="paper-grain relative py-20 sm:py-28 overflow-hidden"
    >
      {/* Gently Swaying Watercolor Bougainvillea Branch on Top-Right */}
      <motion.img
        src="/images/blossom-branch.png"
        alt=""
        aria-hidden="true"
        animate={{ rotate: [0, 1.8, -1.2, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "top right" }}
        className="pointer-events-none select-none absolute -top-6 -right-10 w-56 sm:w-80 md:w-96 opacity-90 -scale-x-100"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6">
        {/* Scalloped Mughal Gold Arch Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-12"
        >
          <MughalArchTop className="mb-4" />
          <p className="font-ui text-[10px] sm:text-[11px] font-medium tracking-[0.32em] uppercase text-[#8a7467] mb-2">
            {t.coupleKicker}
          </p>
          <h2 className="font-script text-5xl sm:text-6xl text-[#5e2930] leading-tight">
            {t.coupleTitle}
          </h2>
          <SmallHeartFlourish className="mt-3" />
        </motion.div>

        {/* Vertical Stacked Framed Couple Cards */}
        <div className="flex flex-col gap-6 sm:gap-8">
          <CouplePortraitCard
            role={t.theBride}
            fullName={WEDDING.bride.fullName}
            initials={WEDDING.bride.initials}
            parents={WEDDING.bride.parents}
            city={WEDDING.bride.city}
            phone={WEDDING.bride.phone}
            bio={WEDDING.bride.bio}
            portraitUrl={WEDDING.bride.portraitUrl}
            direction="left"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SmallHeartFlourish className="my-1" />
          </motion.div>

          <CouplePortraitCard
            role={t.theGroom}
            fullName={WEDDING.groom.fullName}
            initials={WEDDING.groom.initials}
            parents={WEDDING.groom.parents}
            city={WEDDING.groom.city}
            phone={WEDDING.groom.phone}
            bio={WEDDING.groom.bio}
            portraitUrl={WEDDING.groom.portraitUrl}
            direction="right"
          />
        </div>
      </div>
    </section>
  );
}
