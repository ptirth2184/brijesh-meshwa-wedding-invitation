"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Download, Lock, ArrowLeft } from "lucide-react";

interface RsvpEntry {
  id: string;
  name: string;
  contact: string;
  attending: "yes" | "no";
  guests: string;
  events?: string[];
  dietary: string;
  message: string;
  submittedAt: string;
}

export default function AdminRsvpPage() {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [entries, setEntries] = useState<RsvpEntry[] | null>(null);

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/rsvp", {
        headers: { "x-admin-passcode": passcode },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Incorrect passcode.");
        return;
      }
      setEntries(data.entries || []);
    } catch {
      setError("Could not reach the RSVP API.");
    } finally {
      setLoading(false);
    }
  }

  function exportCsv() {
    if (!entries?.length) return;
    const header = ["Name", "Contact", "Attending", "Guests", "Events", "Dietary", "Blessings", "Submitted At"];
    const rows = entries.map((e) => [
      e.name,
      e.contact,
      e.attending === "yes" ? "Yes" : "No",
      e.guests,
      (e.events || []).join(" | "),
      e.dietary,
      e.message.replace(/\n/g, " "),
      new Date(e.submittedAt).toLocaleString(),
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "brijesh-meshwa-rsvps.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const attending = (entries || []).filter((e) => e.attending === "yes");
  const declined = (entries || []).filter((e) => e.attending === "no");
  const headcount = attending.reduce((sum, e) => {
    const num = parseInt(e.guests, 10);
    return sum + (Number.isNaN(num) ? 1 : num);
  }, 0);

  return (
    <main className="paper-grain min-h-screen py-14 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-ui text-[10px] font-semibold tracking-[0.2em] uppercase text-[#5e2930] hover:text-[#b5544d] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Invitation
        </Link>

        <div className="text-center mb-10">
          <p className="font-ui text-[10px] tracking-[0.28em] uppercase text-[#b89246]">
            Private Family Dashboard
          </p>
          <h1 className="font-script text-5xl text-[#5e2930] mt-1">
            Guest RSVP List
          </h1>
        </div>

        {entries === null ? (
          <form
            onSubmit={handleUnlock}
            className="stationery-frame mx-auto max-w-md px-8 py-10 text-center space-y-5 shadow-[0_14px_38px_rgba(94,41,48,0.06)]"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#b89246] text-[#5e2930]">
              <Lock className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <p className="font-serif-editorial text-lg text-[#4c413d]">
              Enter family passcode to view responses
            </p>
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Passcode"
              className="w-full min-h-[44px] border-b border-[#b89246]/65 bg-transparent px-2 py-2 text-center font-ui text-sm text-[#382f2c] focus:border-[#5e2930] focus:outline-none"
            />
            {error && <p className="font-ui text-xs text-[#9e2a2b]">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full border border-[#b89246] bg-[#5e2930] py-3 font-display text-xs tracking-[0.24em] uppercase text-[#fbf7ee] hover:bg-[#461c22] cursor-pointer"
            >
              {loading ? "Checking..." : "Unlock"}
            </button>
          </form>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Total Responses", value: entries.length },
                { label: "Attending", value: attending.length },
                { label: "Declined", value: declined.length },
                { label: "Est. Headcount", value: headcount },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="stationery-frame px-5 py-6 text-center"
                >
                  <p className="font-display text-2xl sm:text-3xl text-[#5e2930]">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-ui text-[10px] tracking-[0.2em] uppercase text-[#8a7467]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={exportCsv}
                disabled={entries.length === 0}
                className="inline-flex items-center gap-2 border border-[#5e2930] bg-[#5e2930] px-4 py-2 font-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#fbf7ee] hover:bg-[#461c22] disabled:opacity-50 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
            </div>

            <div className="stationery-frame overflow-x-auto">
              <table className="w-full text-left border-collapse font-serif-editorial">
                <thead>
                  <tr className="border-b border-[#b89246]/40 bg-[#f4ece0] font-ui text-[10px] tracking-[0.18em] uppercase text-[#5e2930]">
                    <th className="px-4 py-3">Guest</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Party</th>
                    <th className="px-4 py-3">Functions</th>
                    <th className="px-4 py-3">Dietary &amp; Wishes</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-[#7a6b63] italic">
                        No RSVPs received yet.
                      </td>
                    </tr>
                  ) : (
                    entries.map((entry) => (
                      <tr key={entry.id} className="border-b border-[#b89246]/20 align-top">
                        <td className="px-4 py-3 font-semibold text-[#5e2930]">{entry.name}</td>
                        <td className="px-4 py-3 text-sm text-[#4c413d]">{entry.contact}</td>
                        <td className="px-4 py-3 text-sm">
                          {entry.attending === "yes" ? (
                            <span className="text-[#2f6846] font-semibold">Attending</span>
                          ) : (
                            <span className="text-[#8f3e38]">Declined</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm">{entry.guests}</td>
                        <td className="px-4 py-3 text-xs text-[#665952]">
                          {entry.events?.length ? entry.events.join(", ") : "—"}
                        </td>
                        <td className="px-4 py-3 text-sm text-[#5c4f49]">
                          {entry.dietary && <div><em>{entry.dietary}</em></div>}
                          {entry.message && <div className="italic">&ldquo;{entry.message}&rdquo;</div>}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
