import type { Stylist } from "@/types";
import { images } from "./images";

/** Fully fictional team. Portraits: Unsplash. */
export const stylists: Stylist[] = [
  {
    id: "aanya",
    firstName: "Aanya",
    lastName: "Kapoor",
    role: "Creative Director",
    image: images.teamAanya,
    yearsExperience: 14,
    categories: ["cut", "bridal"],
    specialisms: ["Precision cuts", "Restyles", "Editorial styling"],
    bio: "Aanya trained in London and Mumbai before opening Maison Velour in 2019. She cuts for the way hair moves through the week, not just how it looks on the day.",
  },
  {
    id: "kabir",
    firstName: "Kabir",
    lastName: "Sethi",
    role: "Master Colourist",
    image: images.teamKabir,
    yearsExperience: 11,
    categories: ["colour", "ritual", "cut"],
    specialisms: ["Balayage", "Colour correction", "Glossing"],
    bio: "Kabir is known for soft, lived-in colour that grows out gracefully. He will always tell you honestly what your hair can safely take.",
  },
  {
    id: "meher",
    firstName: "Meher",
    lastName: "Iyer",
    role: "Skin Therapist",
    image: images.teamMeher,
    yearsExperience: 9,
    categories: ["skin", "bridal"],
    specialisms: ["Facials", "HydraFacial", "Pre-bridal skin"],
    bio: "Meher builds every treatment around your skin on the day. Calm, thorough and never a hard sell on products.",
  },
  {
    id: "rohan",
    firstName: "Rohan",
    lastName: "D’Souza",
    role: "Senior Stylist & Grooming",
    image: images.teamRohan,
    yearsExperience: 10,
    categories: ["groom", "cut", "ritual"],
    specialisms: ["Men’s cuts", "Beard sculpting", "Textured hair"],
    bio: "Rohan brings barbering precision to every cut. Expect clean lines, practical advice for home and a hot towel to finish.",
  },
  {
    id: "tara",
    firstName: "Tara",
    lastName: "Nair",
    role: "Bridal & Makeup Artist",
    image: images.teamTara,
    yearsExperience: 8,
    categories: ["nails", "bridal"],
    specialisms: ["Bridal makeup", "Occasion looks", "Gel & nail art"],
    bio: "Tara’s work is detailed and quietly bold. She leads our bridal team and plans every look with a full trial.",
  },
];

export const getStylist = (id: string) => stylists.find((s) => s.id === id);
export const fullName = (s: Stylist) => `${s.firstName} ${s.lastName}`;
