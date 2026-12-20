import { WEDDING } from "@/data/wedding";

export interface CalendarEventInput {
  title: string;
  description: string;
  location: string;
  startDate: string; // YYYYMMDD or YYYYMMDDTHHMMSS
  endDate: string;
  allDay?: boolean;
}

export function buildGoogleCalendarUrl(ev: CalendarEventInput): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.title,
    details: ev.description,
    location: ev.location,
    dates: `${ev.startDate}/${ev.endDate}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(ev: CalendarEventInput, filename = "brijesh-meshva-wedding.ics") {
  const dtStart = ev.allDay ? `DTSTART;VALUE=DATE:${ev.startDate}` : `DTSTART:${ev.startDate}`;
  const dtEnd = ev.allDay ? `DTEND;VALUE=DATE:${ev.endDate}` : `DTEND:${ev.endDate}`;
  const uid = `brijesh-meshva-${Date.now()}@wedding`;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Brijesh & Meshva Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    dtStart,
    dtEnd,
    `SUMMARY:${ev.title}`,
    `DESCRIPTION:${ev.description.replace(/\n/g, "\\n")}`,
    `LOCATION:${ev.location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const MAIN_WEDDING_CALENDAR_EVENT: CalendarEventInput = {
  title: `${WEDDING.groom.fullName} & ${WEDDING.bride.fullName} — Wedding`,
  description: `Celebrating the wedding of ${WEDDING.groom.fullName} and ${WEDDING.bride.fullName}. Please RSVP online.`,
  location: WEDDING.venue.address,
  startDate: "20271230",
  endDate: "20271231",
  allDay: true,
};
