import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export interface RsvpRecord {
  id: string;
  name: string;
  contact: string;
  attending: "yes" | "no";
  guests: string;
  events: string[];
  dietary: string;
  message: string;
  submittedAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "rsvps.json");

async function readRsvps(): Promise<RsvpRecord[]> {
  try {
    const content = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET(request: NextRequest) {
  const entries = await readRsvps();
  const attendingEntries = entries.filter((e) => e.attending === "yes");
  const expectedPasscode = process.env.ADMIN_PASSCODE || "brijesh2027";
  const providedPasscode = request.headers.get("x-admin-passcode");

  // If authenticated as admin, return the full guest list
  if (providedPasscode) {
    if (providedPasscode !== expectedPasscode) {
      return NextResponse.json({ error: "Invalid passcode." }, { status: 401 });
    }
    return NextResponse.json({
      totalResponses: entries.length,
      attendingResponses: attendingEntries.length,
      entries: entries.slice().reverse(),
    });
  }

  return NextResponse.json({
    totalResponses: entries.length,
    attendingResponses: attendingEntries.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const contact = String(body?.contact ?? "").trim();
    const attending: "yes" | "no" = body?.attending === "no" ? "no" : "yes";
    const guests = attending === "yes" ? String(body?.guests ?? "1") : "0";
    const rawEvents = Array.isArray(body?.events) ? body.events : [];
    const events =
      attending === "yes"
        ? rawEvents.map((ev: unknown) => String(ev).slice(0, 60)).slice(0, 10)
        : [];
    const dietary = String(body?.dietary ?? "").trim().slice(0, 200);
    const message = String(body?.message ?? "").trim().slice(0, 800);

    if (!name || !contact) {
      return NextResponse.json(
        { error: "Name and contact information are required." },
        { status: 400 }
      );
    }

    const entry: RsvpRecord = {
      id: `rsvp_${Date.now()}`,
      name: name.slice(0, 120),
      contact: contact.slice(0, 120),
      attending,
      guests,
      events,
      dietary,
      message,
      submittedAt: new Date().toISOString(),
    };

    // 1. Optional Google Sheets Webhook (set GOOGLE_SHEETS_WEBHOOK_URL in .env / Vercel)
    let sentToSheets = false;
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(entry),
        });
        sentToSheets = res.ok;
      } catch {
        sentToSheets = false;
      }
    }

    // 2. Local JSON persistence for dev / self-hosted deployments
    let persistedToFile = false;
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      const existing = await readRsvps();
      existing.push(entry);
      await fs.writeFile(DATA_FILE, JSON.stringify(existing, null, 2), "utf8");
      persistedToFile = true;
    } catch {
      persistedToFile = false;
    }

    return NextResponse.json(
      { ok: true, persistedToFile, sentToSheets, entry },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
