import type { StaticImageData } from "next/image";

export type CategoryId = "cut" | "colour" | "ritual" | "skin" | "nails" | "groom" | "bridal";

export interface ServiceCategory {
  id: CategoryId;
  name: string;
  /** One or two sentences, shown on Home and Services. */
  blurb: string;
  image: StaticImageData;
  imageAlt: string;
}

export interface Service {
  id: string;
  category: CategoryId;
  name: string;
  description: string;
  durationMin: number;
  /** Price in Indian rupees. */
  price: number;
  /** True when the price is a starting point ("from ₹…"). */
  priceFrom?: boolean;
}

export interface Stylist {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  image: StaticImageData;
  yearsExperience: number;
  /** Service categories this person can be booked for. */
  categories: CategoryId[];
  specialisms: string[];
  bio: string;
}

export type GalleryCategory = "bridal" | "makeup" | "hair" | "colour" | "nails" | "groom";

export interface GalleryItem {
  id: string;
  image: StaticImageData;
  alt: string;
  caption: string;
  category: GalleryCategory;
  stylistId: Stylist["id"];
}

export interface Testimonial {
  quote: string;
  name: string;
  service: string;
}

export interface OpeningHours {
  day: string;
  /** JavaScript day index: 0 = Sunday … 6 = Saturday. */
  dayIndex: number;
  /** 24h "HH:MM", or null when closed. */
  open: string | null;
  close: string | null;
}
