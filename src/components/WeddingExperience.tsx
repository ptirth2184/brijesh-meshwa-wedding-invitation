"use client";

import React, { useEffect, useState } from "react";
import { PalaceDoors } from "./PalaceDoors";
import { SunsetHero } from "./SunsetHero";
import { TheCoupleSection } from "./TheCoupleSection";
import { SaveTheDateSection } from "./SaveTheDateSection";
import { WhenWhereSection } from "./WhenWhereSection";
import { EnvelopeInvitationSection } from "./EnvelopeInvitationSection";
import { MomentsGallerySection } from "./MomentsGallerySection";
import { HowToReachSection } from "./HowToReachSection";
import { ClosingRsvpSection } from "./ClosingRsvpSection";
import { FloatingPetals, ScrollProgressGoldThread } from "./FloatingPetals";
import { LanguageProvider, LanguageToggle } from "./LanguageContext";

export function WeddingExperience() {
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get("guest")?.trim();
    if (guest) {
      setGuestName(guest.slice(0, 60));
    }

    // If a guest opens a direct #rsvp link, gently skip the doors so they land right on RSVP
    if (window.location.hash === "#rsvp") {
      setDoorsOpen(true);
    }
  }, []);

  function handleReplayDoors() {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setDoorsOpen(false);
  }

  return (
    <LanguageProvider guestName={guestName}>
      <PalaceDoors isOpen={doorsOpen} onOpen={() => setDoorsOpen(true)} />

      {doorsOpen && (
        <>
          <ScrollProgressGoldThread />
          <FloatingPetals />
          <LanguageToggle />
        </>
      )}

      <main>
        <SunsetHero />
        <TheCoupleSection />
        <SaveTheDateSection />
        <WhenWhereSection />
        <MomentsGallerySection />
        <EnvelopeInvitationSection />
        <HowToReachSection />
        <ClosingRsvpSection onReplayDoors={handleReplayDoors} />
      </main>
    </LanguageProvider>
  );
}
