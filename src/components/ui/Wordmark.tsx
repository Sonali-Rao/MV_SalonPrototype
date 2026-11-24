import Link from "next/link";
import clsx from "clsx";
import { Monogram } from "./Monogram";

/** Logo lock-up: monogram + spaced wordmark. Links home. */
export function Wordmark({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Maison Velour — home"
      className={clsx("inline-flex items-center gap-3.5 font-serif text-[17px] font-medium tracking-[0.2em] whitespace-nowrap", className)}
    >
      <Monogram className="text-[27px] tracking-normal" />
      <span className="max-[380px]:text-[14px]">MAISON VELOUR</span>
    </Link>
  );
}
