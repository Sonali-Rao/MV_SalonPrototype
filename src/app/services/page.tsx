import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceMenu } from "@/components/services/ServiceMenu";
import { ServiceMenuFromUrl } from "@/components/services/ServiceMenuFromUrl";

export const metadata: Metadata = {
  title: "Services & Prices",
  description: "Cuts, colour, hair rituals, skin, nails, grooming and bridal at Maison Velour, Indiranagar. Full menu with prices in ₹.",
};

const goodToKnow = [
  { title: "Consultation included", text: "Every appointment starts with a conversation. Your artist confirms the final price before they begin." },
  { title: "Colour patch test", text: "New colour clients need a quick patch test at least 48 hours before their appointment." },
  { title: "Changing plans", text: "Please give us 24 hours’ notice to move or cancel, so someone else can take your slot." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Menu & prices"
        title={["*Services*"]}
        lede="Prices are starting points. Longer or thicker hair may take more time — we’ll always tell you before we start."
      />

      {/* Static fallback renders the full menu; the URL-aware version takes over on the client. */}
      <Suspense fallback={<ServiceMenu initialCategory="all" />}>
        <ServiceMenuFromUrl />
      </Suspense>

      <section aria-labelledby="know-heading" className="section dark">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 id="know-heading" className="h2 lg:col-span-4">
            Good to <em>know</em>
          </h2>
          <ul className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {goodToKnow.map((g, i) => (
              <li key={g.title}>
                <Reveal delay={i * 0.08}>
                  <p className="label mb-3 text-gold">{g.title}</p>
                  <p className="text-taupe-light">{g.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-8 lg:col-start-5">
            <ButtonLink href="/book" variant="light">
              Book an appointment
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
