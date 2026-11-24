import Image from "next/image";
import Link from "next/link";
import { stylists } from "@/data/stylists";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkArrow } from "@/components/ui/LinkArrow";

/** "(04) The artists" — staggered duotone portraits; colour returns on hover. */
export function TeamStrip() {
  return (
    <section aria-labelledby="team-heading" className="section dark overflow-hidden">
      <div className="wrap">
        <div className="mb-[clamp(40px,6vw,88px)] grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <SectionLabel index="04" className="md:col-span-2">
            The artists
          </SectionLabel>
          <LineReveal id="team-heading" className="h2" lines={["Five hands,", "*one* standard."]} />
          <LinkArrow href="/team" className="justify-self-start">
            Meet the team
          </LinkArrow>
        </div>

        {/* The whole row reveals together: on phones it scrolls sideways, and per-card
            reveals would never fire for cards that start off-screen to the right. */}
        <Reveal>
        <ul className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-3 lg:mx-0 lg:grid lg:grid-cols-5 lg:items-start lg:gap-6 lg:overflow-visible lg:px-0">
          {stylists.map((s) => (
            <li key={s.id} className="w-[min(240px,62vw)] shrink-0 snap-start lg:w-auto lg:even:mt-[clamp(40px,6vw,96px)]">
                <Link href={`/team#${s.id}`} className="duo-hover group block">
                  <figure className="duo relative mb-4 aspect-[3/4] overflow-hidden">
                    <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 18vw, 240px" placeholder="blur" className="object-cover group-hover:scale-[1.04]" />
                  </figure>
                  <p className="label text-taupe-light">{s.role}</p>
                  <h3 className="mt-1.5 text-[clamp(22px,2vw,30px)]">
                    {s.firstName} <em>{s.lastName}</em>
                  </h3>
                </Link>
            </li>
          ))}
        </ul>
        </Reveal>
      </div>
    </section>
  );
}
