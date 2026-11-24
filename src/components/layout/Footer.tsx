import Link from "next/link";
import { salon } from "@/data/salon";

/** Site footer: brand line, visit, hours, contact, and an oversized wordmark. */
export function Footer() {
  return (
    <footer className="dark border-t border-line-dark pt-[clamp(72px,9vw,120px)]">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-serif text-[clamp(28px,3vw,42px)] leading-[1.1]">
              Hair, skin &amp; nails,
              <br />
              <em>considered.</em>
            </p>
            <p className="mt-4 max-w-[34ch] text-taupe-light">A quiet-luxury salon in Indiranagar, Bengaluru.</p>
          </div>

          <FooterCol title="Visit">
            <address className="not-italic">
              {salon.address.line1}
              <br />
              {salon.address.line2}
              <br />
              {salon.address.city} {salon.address.postcode}
            </address>
          </FooterCol>

          <FooterCol title="Hours">
            <ul>
              <li className="flex justify-between gap-4">
                <span>Wed – Mon</span>
                <span>10:00 – 20:00</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Weekends from</span>
                <span>09:00</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Tuesday</span>
                <span>Closed</span>
              </li>
            </ul>
          </FooterCol>

          <FooterCol title="Contact">
            <ul>
              <li>
                <a className="hover:text-gold" href={salon.phone.href}>
                  {salon.phone.display}
                </a>
              </li>
              <li>
                <a className="hover:text-gold" href={salon.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <Link className="hover:text-gold" href="/contact">
                  Directions
                </Link>
              </li>
            </ul>
          </FooterCol>
        </div>

        <p aria-hidden="true" className="mt-[clamp(60px,8vw,120px)] overflow-hidden text-center font-serif text-[12vw] leading-[0.82] tracking-[-0.04em] whitespace-nowrap">
          Maison <em className="text-gold">Velour</em>
        </p>

        <div className="label mt-6 flex flex-wrap justify-between gap-4 border-t border-line-dark py-6 text-taupe-light">
          <span>© {new Date().getFullYear()} Maison Velour — a fictional salon</span>
          <span>Portfolio project · Photography via Unsplash &amp; owner</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="text-[15px] leading-[1.9]">
      <h2 className="label mb-4 font-sans text-taupe-light">{title}</h2>
      {children}
    </div>
  );
}
