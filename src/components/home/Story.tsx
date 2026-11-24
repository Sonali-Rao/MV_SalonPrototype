import { images } from "@/data/images";
import { salon } from "@/data/salon";
import { stylists } from "@/data/stylists";
import { pad2 } from "@/lib/format";
import { CurtainImage } from "@/components/motion/CurtainImage";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkArrow } from "@/components/ui/LinkArrow";

/** "(03) Our story" — asymmetric image + copy with key facts. */
export function Story() {
  const stats = [
    { label: "Established", value: String(salon.established) },
    { label: "Artists", value: pad2(stylists.length) },
    { label: "Chairs", value: "08" },
  ];

  return (
    <section aria-labelledby="story-heading" className="wrap pb-[clamp(88px,12vw,180px)]">
      <div className="grid grid-cols-12 items-center gap-x-6 gap-y-12">
        <CurtainImage
          src={images.salonStory}
          alt="The salon's dark-walled styling room with round mirrors and black chairs"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="col-span-12 aspect-[4/5] md:col-span-6"
        />
        <div className="col-span-12 grid gap-7 md:col-span-5 md:col-start-8">
          <SectionLabel index="03">Our story</SectionLabel>
          <LineReveal id="story-heading" className="h2" lines={["Founded on", "*care,* not trends."]} />
          <Reveal>
            <p className="max-w-[44ch]">
              We opened in {salon.established} with eight chairs and one rule: no one leaves with a look they didn’t ask for. Our artists train
              every month, use gentle, well-made products, and tell you plainly what will — and won’t — work for your hair.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="grid grid-cols-3 border-t border-line pt-6">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-1">
                  <dt className="label text-taupe">{s.label}</dt>
                  <dd className="font-serif text-[clamp(36px,4vw,60px)] leading-none">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.15}>
            <LinkArrow href="/about">Read our story</LinkArrow>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
