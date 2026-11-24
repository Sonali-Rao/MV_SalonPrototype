import type { GalleryCategory, GalleryItem } from "@/types";
import { images } from "./images";

export const galleryCategories: { id: GalleryCategory | "all"; name: string }[] = [
  { id: "all", name: "All" },
  { id: "bridal", name: "Bridal" },
  { id: "makeup", name: "Makeup" },
  { id: "hair", name: "Hair" },
  { id: "colour", name: "Colour" },
  { id: "nails", name: "Nails" },
  { id: "groom", name: "Grooming" },
];

export const gallery: GalleryItem[] = [
  { id: "temple-bridal", image: images.bridalIvoryTemple, category: "bridal", stylistId: "tara", caption: "Temple bridal in ivory silk", alt: "A bride in an ivory and gold silk saree with temple jewellery, smiling as she touches lily pads" },
  { id: "half-up-waves", image: images.hairHalfUpWaves, category: "hair", stylistId: "aanya", caption: "Half-up Hollywood waves", alt: "Side view of long, glossy half-up waves with soft face-framing pieces" },
  { id: "bronze-glam", image: images.makeupBronzeWaves, category: "makeup", stylistId: "tara", caption: "Bronze glam & sleek waves", alt: "A woman with bronze eye makeup and a sleek high ponytail of dark waves" },
  { id: "caramel-waves", image: images.workCaramelWaves, category: "colour", stylistId: "kabir", caption: "Soft caramel waves", alt: "Shoulder-length caramel balayage styled in loose waves" },
  { id: "classic-red", image: images.bridalClassicRed, category: "bridal", stylistId: "tara", caption: "Classic red bridal", alt: "A bride in a red saree with a gold-embroidered border and a sleek bun" },
  { id: "espresso-gel", image: images.serviceNails, category: "nails", stylistId: "tara", caption: "Espresso gel", alt: "A hand with glossy espresso-brown gel nails" },
  { id: "kanjeevaram", image: images.bridalKanjeevaram, category: "bridal", stylistId: "tara", caption: "Kanjeevaram bridal look", alt: "A bride in a magenta and green Kanjeevaram saree with layered gold necklaces" },
  { id: "copper-bob", image: images.workCopperBob, category: "colour", stylistId: "kabir", caption: "Copper gloss bob", alt: "A glossy copper-brown bob seen from behind" },
  { id: "beard-sculpt", image: images.workBeardSculpt, category: "groom", stylistId: "rohan", caption: "Beard sculpt", alt: "A barber trimming and shaping a client's full beard" },
  { id: "reception", image: images.bridalReceptionRed, category: "bridal", stylistId: "tara", caption: "Reception hair & makeup", alt: "A smiling bride in a red embroidered saree with a gold choker" },
  { id: "ash-balayage", image: images.workAshBalayage, category: "colour", stylistId: "kabir", caption: "Ash balayage", alt: "Long waves in a cool ash-brown balayage seen from behind" },
  { id: "nude-manicure", image: images.workNudeManicure, category: "nails", stylistId: "tara", caption: "Nude gel manicure", alt: "Hands with a sheer nude gel manicure resting on a soft surface" },
];
