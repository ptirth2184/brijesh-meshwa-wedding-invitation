"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Link2, RotateCcw } from "lucide-react";
import { WEDDING } from "@/data/wedding";
import { KalashTinyMark, SmallHeartFlourish } from "./Emblems";
import { useLanguage } from "./LanguageContext";

interface SavedRsvp {
  name: string;
  contact: string;
  attending: "yes" | "no";
  guests: string;
  events?: string[];
  dietary: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = "brijesh_meshva_sunset_vows_rsvp";
const ALL_EVENT_IDS = WEDDING.events.map((e) => e.title);

interface ClosingRsvpSectionProps {
  onReplayDoors: () => void;
}

export function ClosingRsvpSection({ onReplayDoors }: ClosingRsvpSectionProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState("2");
  const [selectedEvents, setSelectedEvents] = useState<string[]>(ALL_EVENT_IDS);
  const [dietary, setDietary] = useState("");
  const [message, setMessage] = useState("");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [savedRsvp, setSavedRsvp] = useState<SavedRsvp | null>(null);
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("#rsvp");

  useEffect(() => {
    setShareUrl(`${window.location.origin}/#rsvp`);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedRsvp;
        if (parsed?.name) setSavedRsvp(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function toggleEvent(title: string) {
    setSelectedEvents((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  }

  async function handleCopyLink() {
    const url = `${window.location.origin}/#rsvp`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!contact.trim()) {
      setError("Please share your phone number or email so we can reach you.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          attending,
          guests: attending === "yes" ? guests : "0",
          events: attending === "yes" ? selectedEvents : [],
          dietary: dietary.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not submit your RSVP right now.");
        return;
      }

      const record: SavedRsvp = data.entry;
      setSavedRsvp(record);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      } catch {
        // ignore storage errors
      }
    } catch {
      setError("Network error while saving your RSVP. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleEdit() {
    if (savedRsvp) {
      setName(savedRsvp.name);
      setContact(savedRsvp.contact);
      setAttending(savedRsvp.attending);
      setGuests(savedRsvp.guests === "0" ? "1" : savedRsvp.guests);
      setSelectedEvents(savedRsvp.events?.length ? savedRsvp.events : ALL_EVENT_IDS);
      setDietary(savedRsvp.dietary);
      setMessage(savedRsvp.message);
    }
    setSavedRsvp(null);
  }

  return (
    <>
      <section
        id="rsvp"
        className="parchment-band relative pt-24 pb-20 sm:pt-32 sm:pb-28 border-t border-[#b89246]/30 overflow-hidden"
      >
        {/* Gently Swaying Top-Left & Top-Right Floral Watercolor Branches */}
        <motion.img
          src="/images/blossom-branch.png"
          alt=""
          aria-hidden="true"
          animate={{ rotate: [0, 1.5, -1.2, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top left" }}
          className="pointer-events-none select-none absolute -top-8 -left-10 w-56 sm:w-80 opacity-85"
        />
        <motion.img
          src="/images/blossom-branch.png"
          alt=""
          aria-hidden="true"
          animate={{ rotate: [0, -1.5, 1.2, 0] }}
          transition={{ duration: 9.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top right" }}
          className="pointer-events-none select-none absolute -top-8 -right-10 w-56 sm:w-80 opacity-80 -scale-x-100"
        />

        {/* Editorial Watercolor Bride & Groom Illustration */}
        <motion.img
          src="/images/couple-watercolor.png"
          alt=""
          aria-hidden="true"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none select-none hidden lg:block absolute bottom-0 right-2 w-72 xl:w-80 opacity-95"
        />

        <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-6 text-center">
          <div className="flex justify-center text-[#b89246] mb-3">
            <KalashTinyMark />
          </div>

          <h2 className="font-script text-4xl sm:text-6xl text-[#5e2930] leading-tight">
            {t.closingTitle}
          </h2>

          <p className="mt-4 font-ui text-[10px] sm:text-[11px] font-medium tracking-[0.32em] uppercase text-[#8a7467]">
            {t.saveDateTitle} · {WEDDING.date.monthName} {WEDDING.date.dayNumber},{" "}
            {WEDDING.date.year}
          </p>

          <SmallHeartFlourish className="mt-6 mb-10" />

          {/* RSVP Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="stationery-frame px-6 py-9 sm:px-11 sm:py-11 text-left shadow-[0_18px_48px_rgba(94,41,48,0.08)]"
          >
            <div className="text-center mb-7">
              <p className="font-ui text-[10px] font-semibold tracking-[0.3em] uppercase text-[#b89246]">
                {t.kindlyRespond}
              </p>
              <p className="mt-2 font-serif-editorial italic text-xl sm:text-2xl text-[#5e2930]">
                {t.rsvpSubtext}
              </p>
            </div>

            {/* Direct Shareable RSVP Link Bar */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border border-[#b89246]/35 bg-[#fbf7ee] px-4 py-3">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <Link2 className="w-4 h-4 shrink-0 text-[#b89246]" strokeWidth={1.6} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-ui text-[9px] font-semibold tracking-[0.2em] uppercase text-[#8a7467]">
                    {t.directRsvpLink}
                  </p>
                  <p className="font-ui text-xs text-[#4f433d] truncate">
                    {shareUrl}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 border border-[#5e2930]/75 bg-[#5e2930] px-3.5 py-2 font-ui text-[10px] font-semibold tracking-[0.16em] uppercase text-[#fbf7ee] hover:bg-[#461c22] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={2} />
                    {t.copiedBtn}
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.8} />
                    {t.copyBtn}
                  </>
                )}
              </button>
            </div>

            {savedRsvp ? (
              <div className="py-5 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#b89246] bg-[#fbf7ee] text-[#5e2930]">
                  <Check className="w-6 h-6" strokeWidth={1.8} />
                </div>

                <h3 className="font-script text-4xl text-[#5e2930] mb-1">
                  Thank You, {savedRsvp.name}
                </h3>
                <p className="font-serif-editorial italic text-lg text-[#665952] mb-6">
                  {savedRsvp.attending === "yes"
                    ? "We joyfully look forward to welcoming you on 30th December 2027."
                    : "Thank you for letting us know. You will be warmly remembered on our special day."}
                </p>

                <div className="mx-auto max-w-md border border-[#b89246]/30 bg-[#fbf7ee] px-5 py-4 text-left space-y-1.5 font-serif-editorial text-base text-[#463b36]">
                  <p>
                    <strong className="font-semibold text-[#5e2930]">Response:</strong>{" "}
                    {savedRsvp.attending === "yes" ? t.yesAttend : t.noAttend}
                  </p>
                  <p>
                    <strong className="font-semibold text-[#5e2930]">Contact:</strong>{" "}
                    {savedRsvp.contact}
                  </p>
                  {savedRsvp.attending === "yes" && (
                    <>
                      <p>
                        <strong className="font-semibold text-[#5e2930]">Guests:</strong>{" "}
                        {savedRsvp.guests}
                      </p>
                      {savedRsvp.events && savedRsvp.events.length > 0 && (
                        <p>
                          <strong className="font-semibold text-[#5e2930]">Functions:</strong>{" "}
                          {savedRsvp.events.join(", ")}
                        </p>
                      )}
                      {savedRsvp.dietary && (
                        <p>
                          <strong className="font-semibold text-[#5e2930]">Dietary:</strong>{" "}
                          {savedRsvp.dietary}
                        </p>
                      )}
                    </>
                  )}
                  {savedRsvp.message && (
                    <p>
                      <strong className="font-semibold text-[#5e2930]">Blessings:</strong>{" "}
                      &ldquo;{savedRsvp.message}&rdquo;
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleEdit}
                  className="mt-6 border border-[#5e2930]/60 px-6 py-2.5 font-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#5e2930] hover:bg-[#5e2930] hover:text-[#fbf7ee] transition-colors cursor-pointer"
                >
                  {t.updateResponse}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <fieldset className="space-y-2">
                  <legend className="font-ui text-[10px] font-semibold tracking-[0.2em] uppercase text-[#5e2930] mb-2">
                    {t.willYouJoin}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="cursor-pointer">
                      <input
                        type="radio"
                        name="attending"
                        value="yes"
                        checked={attending === "yes"}
                        onChange={() => setAttending("yes")}
                        className="sr-only peer"
                      />
                      <span className="flex items-center justify-center min-h-[46px] border border-[#b89246]/55 bg-[#fffdf8] px-4 py-2.5 font-serif-editorial text-base text-[#463b36] transition-colors peer-checked:bg-[#5e2930] peer-checked:text-[#fbf7ee] peer-checked:border-[#5e2930]">
                        {t.yesAttend}
                      </span>
                    </label>

                    <label className="cursor-pointer">
                      <input
                        type="radio"
                        name="attending"
                        value="no"
                        checked={attending === "no"}
                        onChange={() => setAttending("no")}
                        className="sr-only peer"
                      />
                      <span className="flex items-center justify-center min-h-[46px] border border-[#b89246]/55 bg-[#fffdf8] px-4 py-2.5 font-serif-editorial text-base text-[#463b36] transition-colors peer-checked:bg-[#5e2930] peer-checked:text-[#fbf7ee] peer-checked:border-[#5e2930]">
                        {t.noAttend}
                      </span>
                    </label>
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block font-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#5e2930] mb-1.5"
                    >
                      {t.yourName}
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      required
                      className="w-full min-h-[44px] border-b border-[#b89246]/65 bg-transparent px-1 py-2 font-serif-editorial text-lg text-[#382f2c] placeholder:text-[#9c8c82] focus:border-[#5e2930] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-contact"
                      className="block font-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#5e2930] mb-1.5"
                    >
                      {t.contactLabel}
                    </label>
                    <input
                      id="rsvp-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91... or email"
                      required
                      className="w-full min-h-[44px] border-b border-[#b89246]/65 bg-transparent px-1 py-2 font-serif-editorial text-lg text-[#382f2c] placeholder:text-[#9c8c82] focus:border-[#5e2930] focus:outline-none"
                    />
                  </div>
                </div>

                {attending === "yes" && (
                  <>
                    {/* Event-Specific Attendance Checkboxes */}
                    <fieldset className="space-y-2">
                      <legend className="font-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#5e2930] mb-1.5">
                        {t.whichEvents}
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {WEDDING.events.map((ev) => {
                          const checked = selectedEvents.includes(ev.title);
                          return (
                            <label
                              key={ev.id}
                              className={`flex items-center gap-2 border px-3 py-2 text-sm font-serif-editorial cursor-pointer transition-colors ${
                                checked
                                  ? "border-[#5e2930] bg-[#5e2930]/8 text-[#5e2930]"
                                  : "border-[#b89246]/40 bg-[#fffdf8] text-[#665952]"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleEvent(ev.title)}
                                className="accent-[#5e2930]"
                              />
                              <span className="truncate">{ev.title}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="rsvp-guests"
                          className="block font-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#5e2930] mb-1.5"
                        >
                          {t.guestsLabel}
                        </label>
                        <select
                          id="rsvp-guests"
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full min-h-[44px] border-b border-[#b89246]/65 bg-transparent px-1 py-2 font-serif-editorial text-lg text-[#382f2c] focus:border-[#5e2930] focus:outline-none"
                        >
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="5">5 Guests</option>
                          <option value="6+">6+ Family Members</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="rsvp-dietary"
                          className="block font-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#5e2930] mb-1.5"
                        >
                          {t.dietaryLabel}
                        </label>
                        <input
                          id="rsvp-dietary"
                          type="text"
                          value={dietary}
                          onChange={(e) => setDietary(e.target.value)}
                          placeholder="Jain, Vegetarian, Allergies..."
                          className="w-full min-h-[44px] border-b border-[#b89246]/65 bg-transparent px-1 py-2 font-serif-editorial text-lg text-[#382f2c] placeholder:text-[#9c8c82] focus:border-[#5e2930] focus:outline-none"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block font-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#5e2930] mb-1.5"
                  >
                    {t.blessingsLabel}
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write a note for Brijesh & Meshva..."
                    className="w-full border-b border-[#b89246]/65 bg-transparent px-1 py-2 font-serif-editorial text-lg text-[#382f2c] placeholder:text-[#9c8c82] focus:border-[#5e2930] focus:outline-none resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="font-ui text-xs text-[#9e2a2b]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[50px] border border-[#b89246] bg-[#5e2930] py-3 font-display text-xs tracking-[0.26em] uppercase text-[#fbf7ee] transition-colors hover:bg-[#461c22] disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? t.sendingRsvp : t.sendRsvp}
                </button>
              </form>
            )}
          </motion.div>

          {/* Couple watercolor illustration shown cleanly below card on mobile/tablet */}
          <div className="lg:hidden mt-10 flex justify-center">
            <img
              src="/images/couple-watercolor.png"
              alt="Watercolor illustration of Brijesh and Meshva"
              className="w-56 sm:w-64 opacity-95"
            />
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="paper-grain border-t border-[#b89246]/30 py-10 px-5 text-center">
        <p className="font-script text-3xl text-[#5e2930]">
          {WEDDING.groom.firstName} &amp; {WEDDING.bride.firstName}
        </p>
        <p className="mt-1 font-ui text-[10px] tracking-[0.28em] uppercase text-[#8a7467]">
          {WEDDING.date.shortNumeric}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-6">
          <button
            type="button"
            onClick={onReplayDoors}
            className="inline-flex items-center gap-1.5 font-ui text-[10px] tracking-[0.2em] uppercase text-[#7a685e] hover:text-[#5e2930] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" strokeWidth={1.6} />
            {t.replayDoors}
          </button>

          <a
            href="/admin"
            className="font-ui text-[10px] tracking-[0.2em] uppercase text-[#9b8c82] hover:text-[#5e2930] transition-colors"
          >
            Family Admin
          </a>
        </div>
      </footer>
    </>
  );
}
