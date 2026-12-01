import type { WeddingEvent } from "./wedding";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Parse "YYYY-MM-DDTHH:mm" as a wall-clock time (no timezone shifting). */
function parts(iso: string) {
  const [d, t = "00:00"] = iso.split("T");
  const [y, m, day] = d.split("-").map(Number);
  const [hh, mm] = t.split(":").map(Number);
  const weekday = new Date(Date.UTC(y, m - 1, day)).getUTCDay();
  return { y, m, day, hh, mm, weekday };
}

export function dayKey(iso: string) {
  return iso.split("T")[0];
}

export function longDate(iso: string) {
  const p = parts(iso);
  return `${DAYS[p.weekday]}, ${p.day} ${MONTHS[p.m - 1]} ${p.y}`;
}

export function shortDate(iso: string) {
  const p = parts(iso);
  return `${DAYS[p.weekday].slice(0, 3)}, ${p.day} ${MONTHS[p.m - 1].slice(0, 3)}`;
}

export function timeLabel(ev: WeddingEvent) {
  if (ev.timeLabel) return ev.timeLabel;
  const p = parts(ev.start);
  const h = p.hh % 12 || 12;
  return `${h}:${String(p.mm).padStart(2, "0")} ${p.hh < 12 ? "AM" : "PM"}`;
}

/** IST wall-clock → UTC stamp for calendars, e.g. 20261216T123000Z */
function utcStamp(iso: string, addHours = 0) {
  const p = parts(iso);
  const ms = Date.UTC(p.y, p.m - 1, p.day, p.hh, p.mm) - 330 * 60_000 + addHours * 3_600_000;
  return new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function googleCalendarUrl(ev: WeddingEvent, title: string) {
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: `${ev.name} · ${title}`,
    dates: `${utcStamp(ev.start)}/${utcStamp(ev.start, 3)}`,
    location: ev.venue ?? "",
    details: ev.note ?? "",
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

export function buildIcs(events: WeddingEvent[], title: string) {
  const esc = (s: string) => s.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  const now = utcStamp(new Date().toISOString().slice(0, 16));
  const body = events
    .map((ev) =>
      [
        "BEGIN:VEVENT",
        `UID:${ev.id}-${title.replace(/\W+/g, "")}@invite`,
        `DTSTAMP:${now}`,
        `DTSTART:${utcStamp(ev.start)}`,
        `DTEND:${utcStamp(ev.start, 3)}`,
        `SUMMARY:${esc(`${ev.name} · ${title}`)}`,
        ev.venue ? `LOCATION:${esc(ev.venue)}` : "",
        ev.note ? `DESCRIPTION:${esc(ev.note)}` : "",
        "END:VEVENT",
      ]
        .filter(Boolean)
        .join("\r\n"),
    )
    .join("\r\n");
  return `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Wedding Invite//EN\r\nCALSCALE:GREGORIAN\r\n${body}\r\nEND:VCALENDAR\r\n`;
}

export function formatPhone(p: string) {
  return p.replace(/(\d{5})(\d{5})/, "$1 $2");
}
