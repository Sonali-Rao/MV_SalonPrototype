"use client";

import { useEffect, useRef } from "react";
import { getService } from "@/data/services";
import { fullName, getStylist } from "@/data/stylists";
import { salon } from "@/data/salon";
import { formatPrice } from "@/lib/format";
import { formatDateLong } from "@/lib/availability";
import { Monogram } from "@/components/ui/Monogram";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ANY_STYLIST, type BookingState } from "./bookingState";

/** Final screen. Clearly states that this is a demo and nothing was booked. */
export function Confirmation({ state, onReset }: { state: BookingState; onReset: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);

  const service = getService(state.serviceId ?? "");
  const stylist = state.stylistId && state.stylistId !== ANY_STYLIST ? getStylist(state.stylistId) : undefined;
  const firstName = state.details.name.trim().split(/\s+/)[0];

  const facts = [
    ["Reference", state.reference],
    ["Service", service?.name],
    ["Artist", stylist ? fullName(stylist) : "First available"],
    ["When", state.date && `${formatDateLong(state.date)}, ${state.time}`],
    ["Estimated total", service && formatPrice(service)],
    ["Where", `${salon.address.line1}, Indiranagar`],
  ];

  return (
    <div className="mx-auto grid max-w-[860px] justify-items-center gap-8 py-[clamp(24px,4vw,56px)] text-center">
      <Monogram className="text-[64px]" />
      <h2 ref={headingRef} tabIndex={-1} className="h2">
        Thank you, <em>{firstName}.</em>
      </h2>
      <p className="lede mx-auto max-w-[46ch] text-taupe">Your demo booking request is ready. In a live version, we would confirm by WhatsApp within the hour.</p>

      <Reveal className="w-full">
        <dl className="grid w-full gap-6 bg-bone p-[clamp(24px,3vw,44px)] text-left sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label} className="grid gap-1">
              <dt className="label text-taupe">{label}</dt>
              <dd className="font-serif text-[22px] leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <p role="note" className="max-w-[60ch] border border-gold-ink px-5 py-4 text-[15px]">
        <strong className="font-semibold">Portfolio demonstration.</strong> No appointment has been booked, and none of your details were sent or stored.
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="solid" onClick={onReset}>
          Make another booking
        </Button>
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </div>
  );
}
