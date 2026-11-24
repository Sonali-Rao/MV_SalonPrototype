/**
 * Every image used on the site, in one place.
 * Static imports give Next.js the dimensions and a blur placeholder for free.
 * To swap a photo, replace the file in src/assets/images (or change the import).
 *
 * Photography: Unsplash (Unsplash License) + owner-supplied bridal/makeup/hair photos.
 */
import heroDesktop from "@/assets/images/hero-desktop.jpg";
import heroMobile from "@/assets/images/hero-mobile.jpg";
import salonInterior from "@/assets/images/salon-interior.jpg";
import salonDetail from "@/assets/images/salon-detail.jpg";
import salonStory from "@/assets/images/salon-story.jpg";

import serviceCut from "@/assets/images/service-cut.jpg";
import serviceColour from "@/assets/images/service-colour.jpg";
import serviceRitual from "@/assets/images/service-ritual.jpg";
import serviceSkin from "@/assets/images/service-skin.jpg";
import serviceNails from "@/assets/images/service-nails.jpg";
import serviceGrooming from "@/assets/images/service-grooming.jpg";

import teamAanya from "@/assets/images/team-aanya.jpg";
import teamKabir from "@/assets/images/team-kabir.jpg";
import teamMeher from "@/assets/images/team-meher.jpg";
import teamRohan from "@/assets/images/team-rohan.jpg";
import teamTara from "@/assets/images/team-tara.jpg";

import bridalIvoryTemple from "@/assets/images/bridal-ivory-temple.webp";
import bridalClassicRed from "@/assets/images/bridal-classic-red.webp";
import bridalReceptionRed from "@/assets/images/bridal-reception-red.webp";
import bridalKanjeevaram from "@/assets/images/bridal-kanjeevaram.webp";
import hairHalfUpWaves from "@/assets/images/hair-half-up-waves.png";
import makeupBronzeWaves from "@/assets/images/makeup-bronze-waves.webp";

import workCaramelWaves from "@/assets/images/work-caramel-waves.jpg";
import workCopperBob from "@/assets/images/work-copper-bob.jpg";
import workBeardSculpt from "@/assets/images/work-beard-sculpt.jpg";
import workAshBalayage from "@/assets/images/work-ash-balayage.jpg";
import workNudeManicure from "@/assets/images/work-nude-manicure.jpg";

export const images = {
  heroDesktop,
  heroMobile,
  salonInterior,
  salonDetail,
  salonStory,
  serviceCut,
  serviceColour,
  serviceRitual,
  serviceSkin,
  serviceNails,
  serviceGrooming,
  teamAanya,
  teamKabir,
  teamMeher,
  teamRohan,
  teamTara,
  bridalIvoryTemple,
  bridalClassicRed,
  bridalReceptionRed,
  bridalKanjeevaram,
  hairHalfUpWaves,
  makeupBronzeWaves,
  workCaramelWaves,
  workCopperBob,
  workBeardSculpt,
  workAshBalayage,
  workNudeManicure,
} as const;
