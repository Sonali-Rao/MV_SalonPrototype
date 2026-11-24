import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Link> & { external?: boolean };

/** Uppercase text link with an arrow and a self-erasing underline. */
export function LinkArrow({ children, className, external, ...props }: Props) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <Link
      className={clsx("link-arrow", className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      <Icon aria-hidden="true" size={15} strokeWidth={1.6} />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </Link>
  );
}
