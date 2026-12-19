"use client";

import React, { createContext, useContext, useState } from "react";

export type Lang = "en" | "gu";

const COPY = {
  en: {
    navCouple: "Couple",
    navEvents: "Events",
    navRsvp: "RSVP",
    togetherWith: "Together With Their Families",
    inviteHero: "Invite you to celebrate their wedding",
    kindlyRsvpBtn: "Kindly RSVP",
    scrollHint: "Scroll",
    coupleKicker: "Two Souls, One Journey",
    coupleTitle: "The Couple",
    theBride: "The Bride",
    theGroom: "The Groom",
    fromPrefix: "From",
    saveDateKicker: "Mark Your Calendar",
    saveDateTitle: "Save the Date",
    addGoogleCal: "Google Calendar",
    downloadIcs: "Download .ics",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    whenWhereKicker: "Our Wedding",
    whenWhereTitle: "When & Where",
    dressCodeLabel: "Dress Code",
    youreInvited: "You’re Invited",
    dearPrefix: "Dear",
    venueKicker: "The Wedding Venue",
    howToReachTitle: "How To Reach",
    getDirections: "Get Directions",
    travelTitle: "Travel & Palette",
    closingTitle: "Looking forward to celebrating with you!",
    kindlyRespond: "Kindly Respond",
    rsvpSubtext: "Your presence would mean the world to us",
    directRsvpLink: "Direct RSVP Link",
    copyBtn: "Copy",
    copiedBtn: "Copied",
    willYouJoin: "Will You Join Us?",
    yesAttend: "Yes, I’ll be there",
    noAttend: "Sorry, I can’t come",
    whichEvents: "Functions Attending",
    yourName: "Your Name *",
    contactLabel: "Phone or Email *",
    guestsLabel: "Number of Guests",
    dietaryLabel: "Dietary Notes",
    blessingsLabel: "Wishes & Blessings",
    sendRsvp: "Send RSVP",
    sendingRsvp: "Sending RSVP...",
    updateResponse: "Update Response",
    replayDoors: "Replay Palace Doors",
  },
  gu: {
    navCouple: "વર-વધૂ",
    navEvents: "પ્રસંગો",
    navRsvp: "RSVP",
    togetherWith: "પરિવારના સ્નેહ અને આશીર્વાદ સાથે",
    inviteHero: "લગ્ન પ્રસંગે આપને ભાવભર્યું આમંત્રણ છે",
    kindlyRsvpBtn: "RSVP કરો",
    scrollHint: "નીચે જુઓ",
    coupleKicker: "બે હૃદય, એક પવિત્ર સંગમ",
    coupleTitle: "વર અને વધૂ",
    theBride: "વધૂ",
    theGroom: "વર",
    fromPrefix: "નિવાસી",
    saveDateKicker: "તારીખ નોંધી લો",
    saveDateTitle: "શુભ તારીખ",
    addGoogleCal: "ગૂગલ કેલેન્ડર",
    downloadIcs: ".ics ડાઉનલોડ",
    days: "દિવસ",
    hours: "કલાક",
    minutes: "મિનિટ",
    seconds: "સેકન્ડ",
    whenWhereKicker: "અમારા લગ્ન પ્રસંગો",
    whenWhereTitle: "ક્યારે અને ક્યાં",
    dressCodeLabel: "ડ્રેસ કોડ",
    youreInvited: "આપને આમંત્રણ છે",
    dearPrefix: "પ્રિય",
    venueKicker: "લગ્ન સ્થળ",
    howToReachTitle: "કેવી રીતે પહોંચશો",
    getDirections: "દિશા જુઓ",
    travelTitle: "પ્રવાસ અને રંગ પસંદગી",
    closingTitle: "આપના આગમનની આતુરતાથી રાહ જોઈએ છીએ!",
    kindlyRespond: "કૃપા કરીને જવાબ આપો",
    rsvpSubtext: "આપની ઉપસ્થિતિ અમારા માટે અમૂલ્ય આશીર્વાદ છે",
    directRsvpLink: "સીધી RSVP લિંક",
    copyBtn: "કોપી કરો",
    copiedBtn: "કોપી થઈ",
    willYouJoin: "શું આપ પધારશો?",
    yesAttend: "હા, હું આવીશ",
    noAttend: "માફ કરશો, હું નહીં આવી શકું",
    whichEvents: "હાજરી આપવાના પ્રસંગો",
    yourName: "આપનું નામ *",
    contactLabel: "ફોન અથવા ઈમેલ *",
    guestsLabel: "મહેમાનોની સંખ્યા",
    dietaryLabel: "ભોજન પસંદગી",
    blessingsLabel: "શુભેચ્છા અને આશીર્વાદ",
    sendRsvp: "RSVP મોકલો",
    sendingRsvp: "મોકલી રહ્યા છીએ...",
    updateResponse: "જવાબ સુધારો",
    replayDoors: "દરવાજા ફરી ખોલો",
  },
} as const;

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof COPY)[Lang];
  guestName: string | null;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: COPY.en,
  guestName: null,
});

export function LanguageProvider({
  children,
  guestName,
}: {
  children: React.ReactNode;
  guestName: string | null;
}) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: COPY[lang], guestName }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <div
      className="fixed top-4 right-4 z-40 inline-flex items-center border border-[#b89246]/65 bg-[#fbf7ee]/90 backdrop-blur-sm shadow-[0_6px_18px_rgba(62,38,24,0.12)]"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`px-2.5 py-1.5 font-ui text-[10px] font-semibold tracking-[0.14em] transition-colors cursor-pointer ${
          lang === "en"
            ? "bg-[#5e2930] text-[#fbf7ee]"
            : "text-[#5e2930] hover:bg-[#eee3d1]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("gu")}
        className={`px-2.5 py-1.5 font-ui text-[10px] font-semibold transition-colors cursor-pointer ${
          lang === "gu"
            ? "bg-[#5e2930] text-[#fbf7ee]"
            : "text-[#5e2930] hover:bg-[#eee3d1]"
        }`}
      >
        ગુજરાતી
      </button>
    </div>
  );
}
