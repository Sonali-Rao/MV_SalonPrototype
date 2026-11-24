"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useRef } from "react";
import { navLinks } from "@/data/salon";
import { Monogram } from "@/components/ui/Monogram";
import { easeLuxe, easeOutExpo } from "@/lib/motion";
import { useDialog } from "@/lib/useDialog";

type Props = { open: boolean; onClose: () => void; onNavigate: () => void };

const links = [{ href: "/", label: "Home" }, ...navLinks, { href: "/book", label: "Book now" }];

/** Full-screen menu for tablet and mobile. Curtain drops in; links rise in sequence. */
export function MobileMenu({ open, onClose, onNavigate }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useDialog(open, ref, onClose, closeRef);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="dark fixed inset-0 z-70 flex flex-col px-[var(--gutter)] pt-6 pb-8"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.8, ease: easeLuxe }}
        >
          <div className="flex h-11 items-center justify-between">
            <Monogram className="text-[28px]" />
            <button ref={closeRef} type="button" onClick={onClose} className="label p-2">
              Close
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-auto">
            <ul className="grid gap-1">
              {links.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: "0%", transition: { duration: 0.8, ease: easeOutExpo, delay: 0.25 + i * 0.06 } }}
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  >
                    <Link
                      href={l.href}
                      onClick={onNavigate}
                      className="block font-serif text-[clamp(40px,11vw,68px)] leading-[1.12] transition-colors hover:text-gold"
                    >
                      {i % 2 ? <em>{l.label}</em> : l.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </nav>

          <div className="label mt-10 flex flex-wrap justify-between gap-4 text-taupe-light">
            <span>Indiranagar, Bengaluru</span>
            <span>Closed Tuesdays</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
