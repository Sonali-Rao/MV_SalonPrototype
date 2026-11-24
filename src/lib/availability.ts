import { openingHours } from "@/data/salon";

/**
 * DEMO availability. There is no backend: "taken" slots are generated from a
 * simple hash, so the same date + artist + time always looks the same.
 */

export type Slot = { time: string; available: boolean };

/** Local date → "2026-11-14" (no timezone shifts). */
export function toISODate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function fromISODate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

const hoursFor = (d: Date) => openingHours.find((h) => h.dayIndex === d.getDay());

/** The next `count` days the salon is open, starting tomorrow (Tuesdays are skipped). */
export function upcomingOpenDates(count = 14, from = new Date()) {
  const dates: Date[] = [];
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (dates.length < count) {
    d.setDate(d.getDate() + 1);
    if (hoursFor(d)?.open) dates.push(new Date(d));
  }
  return dates;
}

function hash(input: string) {
  let h = 0;
  for (const ch of input) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
  return h;
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const toHHMM = (mins: number) => `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;

/** Half-hourly start times that finish before closing; roughly a third are "taken". */
export function slotsFor(iso: string, durationMin: number, stylistId: string): Slot[] {
  const hours = hoursFor(fromISODate(iso));
  if (!hours?.open || !hours.close) return [];
  const slots: Slot[] = [];
  for (let m = toMinutes(hours.open); m + durationMin <= toMinutes(hours.close); m += 30) {
    const time = toHHMM(m);
    slots.push({ time, available: hash(`${iso}|${stylistId}|${time}`) % 3 !== 0 });
  }
  return slots;
}

/** Stable demo reference, e.g. "MV-4821". */
export function bookingReference(seed: string) {
  return `MV-${(hash(seed) % 9000) + 1000}`;
}

export const formatDateLong = (iso: string) =>
  fromISODate(iso).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
