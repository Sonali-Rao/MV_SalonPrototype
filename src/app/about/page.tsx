import type { Metadata } from "next";
import { images } from "@/data/images";
import { salon } from "@/data/salon";
import { stylists } from "@/data/stylists";
import { services } from "@/data/services";
import { pad2 } from "@/lib/format";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { CurtainImage } from "@/components/motion/CurtainImage";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { WordsReveal } from "@/components/motion/WordsReveal";

export const metadata: Metadata = {
  title: "Our Story",
  description: "How Maison Velour began, what we believe, and what to expect when you visit our salon in Indiranagar, Bengaluru.",
};

const principles = [
  { title: "Listen first", text: "Every appointment starts with a proper conversation about your hair, your routine and how much time you want to spend on it at home." },
  { title: "Honest advice", text: "If a treatment won’t help, we’ll say so. If a look needs two visits to get right, we’ll plan it that way." },
  { title: "Unhurried time", text: "We book generous appointments, so no one is rushed and the finish is never an afterthought." },
];

const visit = [
  { step: "Arrive", text: "Tea or coffee, a quiet seat and no waiting room rush." },
  { step: "Consult", text: "Ten minutes with your artist to agree the plan and the price." },
  { step: "Ritual", text: "A slow wash and head massage before any cut or colour." },
  { step: "Finish", text: "Styling tips for home, and your next visit only if you want one." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="The Maison"
        title={["A salon built", "on *care*"]}
        lede={`Opened in ${salon.established} in Indiranagar, with eight chairs and one simple rule.`}
      />

      <section aria-labelledby="origin-label" className="wrap grid grid-cols-12 items-center gap-x-6 gap-y-12 pb-[clamp(88px,12vw,180px)]">
        <CurtainImage
          src={images.salonStory}
          alt="The salon's styling room with round mirrors and black chairs"
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          className="col-span-12 aspect-[4/5] lg:col-span-6"
        />
        <div className="col-span-12 grid gap-7 lg:col-span-5 lg:col-start-8">
          <SectionLabel as="h2" index="01" id="origin-label">
            Where it began
          </SectionLabel>
          <WordsReveal
            className="font-serif text-[clamp(24px,2.4vw,36px)] leading-[1.3] [&_em]:text-taupe"
            text="Our founder, Aanya Kapoor, spent years in busy salons where appointments were squeezed and advice was a sales pitch. Maison Velour is the opposite:"
            emphasis="no one leaves with a look they didn’t ask for."
          />
          <Reveal>
            <p className="max-w-[46ch] text-taupe">
              Today we are a team of five, covering cutting, colour, skin, grooming and bridal. We still keep the salon small on purpose — it’s the only
              way to give everyone the same attention.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className="section dark">
        <div className="wrap">
          <SectionLabel index="02" className="mb-6">
            What we believe
          </SectionLabel>
          <LineReveal id="principles-heading" className="h2 mb-[clamp(48px,6vw,88px)]" lines={["Three things", "we *never* skip"]} />
          <ol className="grid gap-12 md:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.title} className="border-t border-line-dark pt-6">
                <Reveal delay={i * 0.1}>
                  <p className="font-serif text-[18px] text-gold italic" aria-hidden="true">
                    {pad2(i + 1)}
                  </p>
                  <h3 className="mt-3 text-[clamp(26px,2.4vw,36px)]">{p.title}</h3>
                  <p className="mt-4 max-w-[36ch] text-taupe-light">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="visit-heading" className="section wrap grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 grid content-start gap-6 lg:col-span-5">
          <SectionLabel index="03">Your visit</SectionLabel>
          <LineReveal id="visit-heading" className="h2" lines={["What to", "*expect*"]} />
          <ol className="mt-4 border-t border-line">
            {visit.map((v, i) => (
              <li key={v.step} className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-5">
                <span className="font-serif text-[20px] text-taupe italic" aria-hidden="true">
                  {pad2(i + 1)}
                </span>
                <Reveal delay={i * 0.06}>
                  <h3 className="text-[24px]">{v.step}</h3>
                  <p className="mt-1 text-taupe">{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <div className="col-span-12 grid grid-cols-2 gap-4 lg:col-span-6 lg:col-start-7">
          <CurtainImage src={images.salonInterior} alt="A stylist at work in the main salon" sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[3/4]" />
          <CurtainImage
            src={images.salonDetail}
            alt="A client with freshly styled long hair"
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="mt-[clamp(40px,8vw,120px)] aspect-[3/4]"
            delay={0.15}
          />
        </div>
      </section>

      <section aria-label="Maison Velour in numbers" className="wrap pb-[clamp(88px,12vw,180px)]">
        <Reveal>
          <dl className="grid grid-cols-2 gap-y-10 border-y border-line py-10 md:grid-cols-4">
            {[
              ["Established", String(salon.established)],
              ["Artists", pad2(stylists.length)],
              ["Services", String(services.length)],
              ["Chairs", "08"],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="label text-taupe">{label}</dt>
                <dd className="font-serif text-[clamp(44px,5vw,76px)] leading-none">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section aria-labelledby="about-cta" className="section dark text-center">
        <div className="wrap grid justify-items-center gap-8">
          <LineReveal id="about-cta" className="h2" lines={["Come and", "*see us*"]} />
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/book" variant="light">
              Book a visit
            </ButtonLink>
            <ButtonLink href="/team" variant="light">
              Meet the team
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
