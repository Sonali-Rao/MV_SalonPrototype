import type { Metadata } from "next";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { salon } from "@/data/salon";
import { PageHeader } from "@/components/ui/PageHeader";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { Reveal } from "@/components/motion/Reveal";
import { HoursTable } from "@/components/contact/HoursTable";
import { IllustratedMap } from "@/components/contact/IllustratedMap";

export const metadata: Metadata = {
  title: "Contact & Opening Hours",
  description: "Find Maison Velour on 12th Main Road, Indiranagar, Bengaluru. Opening hours, phone, WhatsApp and directions.",
};

const gettingHere = [
  { title: "Metro", text: "Five minutes’ walk from Indiranagar Metro (Purple Line)." },
  { title: "Parking", text: "Street parking on 12th Main. Valet on weekends." },
  { title: "Access", text: "Step-free entrance and a ground-floor treatment room." },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="label mb-4 font-sans text-taupe">{title}</h2>
      {children}
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader label="Visit us" title={["Find *us*"]} lede="A quiet first-floor salon off 100 Feet Road, a short walk from the Metro." />

      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-14 pb-[clamp(88px,12vw,180px)]">
        <Reveal className="col-span-12 grid content-start gap-12 lg:col-span-5">
          <Block title="Address">
            <address className="font-serif text-[26px] leading-[1.35] not-italic">
              Maison Velour
              <br />
              {salon.address.line1}
              <br />
              {salon.address.line2}
              <br />
              {salon.address.city} {salon.address.postcode}
            </address>
          </Block>

          <Block title="Opening hours">
            <HoursTable />
          </Block>

          <Block title="Get in touch">
            <ul className="grid gap-3 text-[17px]">
              <li>
                <a href={salon.phone.href} className="inline-flex items-center gap-3 hover:text-gold-ink">
                  <Phone aria-hidden="true" size={18} strokeWidth={1.6} /> {salon.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${salon.email}`} className="inline-flex items-center gap-3 break-all hover:text-gold-ink">
                  <Mail aria-hidden="true" size={18} strokeWidth={1.6} /> {salon.email}
                </a>
              </li>
            </ul>
            <a href={salon.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-7">
              <MessageCircle aria-hidden="true" size={17} strokeWidth={1.6} />
              Message on WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <p className="mt-3 text-[14px] text-taupe">Demo contact details — for illustration only.</p>
          </Block>
        </Reveal>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Reveal>
            <figure>
              <div className="aspect-square overflow-hidden lg:aspect-[4/5]">
                <IllustratedMap />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="label text-taupe">Illustrated map · not to scale</span>
                <LinkArrow href={salon.directions} external>
                  Get directions
                </LinkArrow>
              </figcaption>
            </figure>
          </Reveal>

          <ul className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
            {gettingHere.map((g, i) => (
              <li key={g.title}>
                <Reveal delay={i * 0.08}>
                  <h3 className="label mb-2 font-sans">{g.title}</h3>
                  <p className="text-[15px] text-taupe">{g.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
