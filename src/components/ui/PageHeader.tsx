import type { ReactNode } from "react";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "./SectionLabel";

type Props = {
  label: string;
  /** Headline lines; wrap words in *asterisks* for italics. */
  title: string[];
  lede?: ReactNode;
};

/** Opening block for inner pages: label, oversized title, short intro. */
export function PageHeader({ label, title, lede }: Props) {
  return (
    <header className="wrap grid grid-cols-12 items-end gap-x-6 gap-y-6 pt-[calc(var(--nav-h)+clamp(56px,8vw,128px))] pb-[clamp(40px,5vw,80px)]">
      <SectionLabel className="col-span-12">{label}</SectionLabel>
      <LineReveal as="h1" className="display col-span-12 lg:col-span-8" lines={title} />
      {lede && (
        <Reveal delay={0.2} className="col-span-12 lg:col-span-4">
          <div className="lede text-taupe">{lede}</div>
        </Reveal>
      )}
    </header>
  );
}
