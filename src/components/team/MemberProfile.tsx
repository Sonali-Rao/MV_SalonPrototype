import clsx from "clsx";
import type { Stylist } from "@/types";
import { fullName } from "@/data/stylists";
import { categories } from "@/data/services";
import { pad2 } from "@/lib/format";
import { CurtainImage } from "@/components/motion/CurtainImage";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";

type Props = { stylist: Stylist; index: number };

/** One artist: duotone portrait + bio, alternating sides down the page. */
export function MemberProfile({ stylist: s, index }: Props) {
  const flipped = index % 2 === 1;
  const bookable = s.categories.map((id) => categories.find((c) => c.id === id)?.name).filter(Boolean);

  return (
    <article
      id={s.id}
      aria-labelledby={`${s.id}-name`}
      className="duo-hover grid scroll-mt-28 grid-cols-12 items-center gap-x-6 gap-y-10 border-t border-line py-[clamp(56px,7vw,110px)]"
    >
      <div className={clsx("duo col-span-12 sm:col-span-8 md:col-span-5", flipped && "md:order-2 md:col-start-8")}>
        <CurtainImage
          src={s.image}
          alt={`Portrait of ${fullName(s)}`}
          sizes="(min-width: 768px) 40vw, (min-width: 640px) 66vw, 100vw"
          className="aspect-[4/5]"
        />
      </div>

      <div className={clsx("col-span-12 grid justify-items-start gap-6 md:col-span-6", flipped ? "md:order-1 md:col-start-1" : "md:col-start-7")}>
        <Reveal>
          <p className="label text-taupe">
            {pad2(index + 1)} — {s.role}
          </p>
        </Reveal>
        <LineReveal id={`${s.id}-name`} className="h2" lines={[`${s.firstName} *${s.lastName}*`]} />
        <Reveal delay={0.1}>
          <p className="max-w-[46ch]">{s.bio}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <h3 className="label mb-3 text-taupe">Specialisms</h3>
          <ul className="flex flex-wrap gap-2">
            {s.specialisms.map((t) => (
              <li key={t} className="rounded-full border border-line px-4 py-1.5 text-[13px] font-medium">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.2}>
          <dl className="grid grid-cols-2 gap-8 border-t border-line pt-5">
            <div>
              <dt className="label text-taupe">Experience</dt>
              <dd className="mt-1 font-serif text-[28px] leading-none">{s.yearsExperience} years</dd>
            </div>
            <div>
              <dt className="label text-taupe">Book for</dt>
              <dd className="mt-1.5 text-[15px] leading-snug">{bookable.join(", ")}</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={0.25}>
          <ButtonLink href={`/book?stylist=${s.id}`}>Book with {s.firstName}</ButtonLink>
        </Reveal>
      </div>
    </article>
  );
}
