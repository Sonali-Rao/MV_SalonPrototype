import type { CategoryId, Service, ServiceCategory } from "@/types";
import { images } from "./images";

export const categories: ServiceCategory[] = [
  {
    id: "cut",
    name: "Cut & Style",
    blurb: "Precision cutting and finishing, shaped around the way your hair naturally falls.",
    image: images.serviceCut,
    imageAlt: "A stylist preparing for a cut at her station",
  },
  {
    id: "colour",
    name: "Colour",
    blurb: "Soft, dimensional colour that grows out gracefully. Patch test required 48 hours before.",
    image: images.serviceColour,
    imageAlt: "A colourist applying colour to a client's hair",
  },
  {
    id: "ritual",
    name: "Hair Rituals",
    blurb: "Treatments to repair, smooth and restore — chosen after a scalp and strand check.",
    image: images.serviceRitual,
    imageAlt: "A stylist blow-drying a client's hair with a round brush",
  },
  {
    id: "skin",
    name: "Skin",
    blurb: "Facials built around your skin on the day, using gentle, clinically tested products.",
    image: images.serviceSkin,
    imageAlt: "A client relaxing during a facial treatment",
  },
  {
    id: "nails",
    name: "Nails",
    blurb: "Clean, long-lasting manicures and pedicures, with considered nail art.",
    image: images.serviceNails,
    imageAlt: "A hand with glossy espresso-brown gel nails",
  },
  {
    id: "groom",
    name: "Grooming",
    blurb: "Barbering precision: sharp cuts, sculpted beards and a proper hot-towel finish.",
    image: images.serviceGrooming,
    imageAlt: "A man relaxing during a grooming appointment",
  },
  {
    id: "bridal",
    name: "Bridal",
    blurb: "Hair, makeup and skin for your wedding, always planned with a full trial first.",
    image: images.bridalClassicRed,
    imageAlt: "A bride in a red saree with gold jewellery",
  },
];

export const services: Service[] = [
  { id: "signature-cut", category: "cut", name: "Signature Cut", description: "Consultation, wash, precision cut and blow-dry finish.", durationMin: 60, price: 2200 },
  { id: "restyle", category: "cut", name: "Restyle", description: "A complete change of shape, with time to plan it together.", durationMin: 90, price: 3200 },
  { id: "blow-dry", category: "cut", name: "Blow-dry", description: "Wash and a smooth, lasting finish — sleek, waves or volume.", durationMin: 45, price: 1800 },
  { id: "occasion-styling", category: "cut", name: "Occasion Styling", description: "Up-dos, braids and polished looks for events.", durationMin: 75, price: 4500 },

  { id: "global-colour", category: "colour", name: "Global Colour", description: "One rich, even shade from root to tip.", durationMin: 120, price: 5500, priceFrom: true },
  { id: "balayage", category: "colour", name: "Hand-painted Balayage", description: "Lived-in, sun-touched brightness with a soft root.", durationMin: 210, price: 12000, priceFrom: true },
  { id: "gloss", category: "colour", name: "Gloss & Tone", description: "Refreshes tone and adds high shine between colours.", durationMin: 60, price: 3500 },
  { id: "root-touch-up", category: "colour", name: "Root Touch-up", description: "Seamless regrowth coverage up to 2 cm.", durationMin: 75, price: 3800 },

  { id: "keratin", category: "ritual", name: "Keratin Smoothing", description: "Reduces frizz and drying time for up to four months.", durationMin: 180, price: 9500, priceFrom: true },
  { id: "bond-repair", category: "ritual", name: "Bond Repair Ritual", description: "Rebuilds strength in coloured or heat-styled hair.", durationMin: 60, price: 4200 },
  { id: "scalp-detox", category: "ritual", name: "Scalp Detox", description: "Exfoliation, massage and a balancing treatment.", durationMin: 50, price: 2800 },
  { id: "hair-spa", category: "ritual", name: "Velour Hair Spa", description: "Deep conditioning with a slow head and shoulder massage.", durationMin: 60, price: 2500 },

  { id: "signature-facial", category: "skin", name: "Signature Facial", description: "Cleanse, exfoliate, extract and hydrate, tailored to you.", durationMin: 75, price: 4500 },
  { id: "hydrafacial", category: "skin", name: "HydraFacial", description: "Deep cleansing and hydration with no downtime.", durationMin: 60, price: 7500 },
  { id: "brightening", category: "skin", name: "Brightening Ritual", description: "Targets dullness and uneven tone with vitamin C.", durationMin: 75, price: 5500 },
  { id: "express-glow", category: "skin", name: "Express Glow", description: "A 40-minute refresh before an event.", durationMin: 40, price: 3000 },

  { id: "gel-manicure", category: "nails", name: "Gel Manicure", description: "Shape, cuticle care and a two-week gel finish.", durationMin: 60, price: 1800 },
  { id: "spa-pedicure", category: "nails", name: "Spa Pedicure", description: "Soak, exfoliation, massage and polish.", durationMin: 60, price: 2200 },
  { id: "nail-art", category: "nails", name: "Nail Art", description: "From minimal lines to detailed hand-painted designs.", durationMin: 30, price: 1200, priceFrom: true },
  { id: "mani-pedi", category: "nails", name: "Manicure & Pedicure", description: "Both, side by side, in one calm visit.", durationMin: 100, price: 3500 },

  { id: "gents-cut", category: "groom", name: "Gentleman’s Cut", description: "Consultation, cut, wash and style.", durationMin: 45, price: 1200 },
  { id: "beard-sculpt", category: "groom", name: "Beard Sculpt", description: "Shaping, line-up and conditioning oil.", durationMin: 30, price: 900 },
  { id: "hot-towel-shave", category: "groom", name: "Hot-towel Shave", description: "A traditional straight-razor shave.", durationMin: 40, price: 1500 },
  { id: "cut-and-beard", category: "groom", name: "Cut & Beard", description: "The full refresh, finished with a hot towel.", durationMin: 60, price: 1900 },

  { id: "bridal-trial", category: "bridal", name: "Bridal Trial", description: "Plan and test your full hair and makeup look.", durationMin: 150, price: 8000 },
  { id: "bridal-day", category: "bridal", name: "Bridal Hair & Makeup", description: "Your wedding-day look, finished to last all day.", durationMin: 240, price: 25000, priceFrom: true },
  { id: "pre-bridal", category: "bridal", name: "Pre-bridal Skin Package", description: "Three facials in the six weeks before your wedding.", durationMin: 90, price: 18000 },
  { id: "bridal-party", category: "bridal", name: "Bridal Party Styling", description: "Hair and makeup, per guest.", durationMin: 90, price: 6500, priceFrom: true },
];

export const getService = (id: string) => services.find((s) => s.id === id);
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id);
export const servicesIn = (id: CategoryId) => services.filter((s) => s.category === id);
export const lowestPriceIn = (id: CategoryId) => Math.min(...servicesIn(id).map((s) => s.price));
