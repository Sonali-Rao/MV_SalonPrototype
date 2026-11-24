import type { CategoryId } from "@/types";
import { getService } from "@/data/services";
import { getStylist } from "@/data/stylists";
import type { BookingDetails, DetailsErrors, DetailsField } from "@/lib/validation";

/** Special stylist id meaning "match me with whoever is free". */
export const ANY_STYLIST = "any";

export type Step = 1 | 2 | 3 | 4;
export const STEPS: { step: Step; label: string }[] = [
  { step: 1, label: "Service" },
  { step: 2, label: "Artist" },
  { step: 3, label: "Date & time" },
  { step: 4, label: "Your details" },
];

export type BookingState = {
  step: Step;
  /** Category tab shown in step 1. */
  category: CategoryId;
  serviceId: string | null;
  stylistId: string | null;
  date: string | null;
  time: string | null;
  details: BookingDetails;
  errors: DetailsErrors;
  /** Demo reference once confirmed; null while booking. */
  reference: string | null;
};

export type BookingAction =
  | { type: "category"; category: CategoryId }
  | { type: "service"; id: string }
  | { type: "stylist"; id: string }
  | { type: "date"; iso: string }
  | { type: "time"; time: string }
  | { type: "field"; field: DetailsField; value: string | boolean }
  | { type: "errors"; errors: DetailsErrors }
  | { type: "go"; step: Step }
  | { type: "confirm"; reference: string }
  | { type: "reset" };

const emptyDetails: BookingDetails = { name: "", phone: "", email: "", notes: "", consent: false };

/** Can this artist perform this service? "First available" always can. */
export function stylistOffers(stylistId: string, serviceId: string) {
  if (stylistId === ANY_STYLIST) return true;
  const service = getService(serviceId);
  return !!service && !!getStylist(stylistId)?.categories.includes(service.category);
}

/** Build the starting state, honouring ?service= and ?stylist= from the URL. */
export function initialBooking(prefill: { serviceId?: string | null; stylistId?: string | null }): BookingState {
  const service = prefill.serviceId ? getService(prefill.serviceId) : undefined;
  const stylist = prefill.stylistId ? getStylist(prefill.stylistId) : undefined;
  const stylistOk = !!stylist && (!service || stylistOffers(stylist.id, service.id));

  return {
    step: service ? (stylistOk ? 3 : 2) : 1,
    category: service?.category ?? stylist?.categories[0] ?? "cut",
    serviceId: service?.id ?? null,
    stylistId: stylistOk ? stylist!.id : null,
    date: null,
    time: null,
    details: emptyDetails,
    errors: {},
    reference: null,
  };
}

export function isStepComplete(s: BookingState, step: Step) {
  if (step === 1) return !!s.serviceId;
  if (step === 2) return !!s.stylistId;
  if (step === 3) return !!(s.date && s.time);
  return true;
}

/** A step is reachable when every step before it is complete. */
export function canReach(s: BookingState, step: Step) {
  for (let n = 1; n < step; n++) if (!isStepComplete(s, n as Step)) return false;
  return true;
}

export function bookingReducer(s: BookingState, a: BookingAction): BookingState {
  switch (a.type) {
    case "category":
      return { ...s, category: a.category };
    case "service": {
      // Changing service can invalidate the artist (different skills) and the time (different length).
      const keepStylist = s.stylistId && stylistOffers(s.stylistId, a.id);
      return { ...s, serviceId: a.id, stylistId: keepStylist ? s.stylistId : null, time: null };
    }
    case "stylist":
      return { ...s, stylistId: a.id, time: null };
    case "date":
      return { ...s, date: a.iso, time: null };
    case "time":
      return { ...s, time: a.time };
    case "field": {
      const errors = { ...s.errors };
      delete errors[a.field]; // clear as the user fixes it; re-checked on blur/submit
      return { ...s, details: { ...s.details, [a.field]: a.value }, errors };
    }
    case "errors":
      return { ...s, errors: a.errors };
    case "go":
      return canReach(s, a.step) ? { ...s, step: a.step } : s;
    case "confirm":
      return { ...s, reference: a.reference };
    case "reset":
      return initialBooking({});
  }
}
