import type { OpeningHours } from "@/types";

/** Fictional salon details. Phone and WhatsApp numbers are placeholders. */
export const salon = {
  name: "Maison Velour",
  tagline: "Quiet Luxury",
  established: 2019,
  address: {
    line1: "14, 12th Main Road",
    line2: "HAL 2nd Stage, Indiranagar",
    city: "Bengaluru",
    postcode: "560008",
  },
  phone: { display: "+91 80 0000 0000", href: "tel:+918000000000" },
  email: "hello@maisonvelour.example",
  whatsapp: "https://wa.me/910000000000",
  directions: "https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru",
} as const;

export const openingHours: OpeningHours[] = [
  { day: "Monday", dayIndex: 1, open: "10:00", close: "20:00" },
  { day: "Tuesday", dayIndex: 2, open: null, close: null },
  { day: "Wednesday", dayIndex: 3, open: "10:00", close: "20:00" },
  { day: "Thursday", dayIndex: 4, open: "10:00", close: "20:00" },
  { day: "Friday", dayIndex: 5, open: "10:00", close: "20:00" },
  { day: "Saturday", dayIndex: 6, open: "09:00", close: "20:00" },
  { day: "Sunday", dayIndex: 0, open: "09:00", close: "19:00" },
];

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/team", label: "Our Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "The Maison" },
  { href: "/contact", label: "Contact" },
] as const;
