"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, useSyncExternalStore } from "react";
import clsx from "clsx";
import { navLinks } from "@/data/salon";
import { Wordmark } from "@/components/ui/Wordmark";
import { ButtonLink } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";

/** Scroll position reduced to the two facts the header cares about. */
function useScrollState() {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("scroll", cb, { passive: true });
      window.addEventListener("resize", cb);
      return () => {
        window.removeEventListener("scroll", cb);
        window.removeEventListener("resize", cb);
      };
    },
    () => `${window.scrollY > 10 ? "scrolled" : "top"}|${window.scrollY < window.innerHeight - 90 ? "hero" : "page"}`,
    () => "top|hero",
  );
}

export function Header() {
  const pathname = usePathname();
  const [scroll, zone] = useScrollState().split("|");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Over the home hero the header is transparent with light text.
  const overHero = pathname === "/" && zone === "hero";
  const solid = !overHero && scroll === "scrolled";

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-60 flex h-[var(--nav-h)] items-center border-b transition-[background-color,color,border-color] duration-500",
          overHero ? "border-transparent text-ivory" : "text-espresso",
          solid ? "border-line bg-ivory/90 backdrop-blur-md" : "border-transparent",
        )}
        data-tone={overHero ? "light" : undefined}
      >
        <div className="wrap grid grid-cols-[1fr_auto] items-center min-[1101px]:grid-cols-[1fr_auto_1fr]">
          <Wordmark className="justify-self-start" />

          <nav aria-label="Primary" className="hidden min-[1101px]:block">
            <ul className="flex gap-[clamp(18px,2.2vw,36px)]">
              {navLinks.map((l) => {
                const active = pathname.startsWith(l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className="group relative py-1.5 text-[13px] font-semibold tracking-[0.12em] uppercase"
                    >
                      {l.label}
                      <span
                        aria-hidden="true"
                        className={clsx(
                          "absolute inset-x-0 bottom-0 h-px origin-left bg-current transition-transform duration-500 ease-luxe",
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-5 justify-self-end">
            <ButtonLink href="/book" variant={overHero ? "light" : "outline"} className="!px-6 !py-3 max-[820px]:hidden">
              Book now
            </ButtonLink>
            <button
              ref={menuButton}
              type="button"
              className="inline-flex items-center gap-2.5 py-2.5 text-[13px] font-semibold tracking-[0.12em] uppercase min-[1101px]:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span aria-hidden="true" className="grid w-[22px] gap-[5px]">
                <span className="h-px bg-current" />
                <span className="h-px bg-current" />
              </span>
              Menu
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} onNavigate={() => setMenuOpen(false)} />
    </>
  );
}
