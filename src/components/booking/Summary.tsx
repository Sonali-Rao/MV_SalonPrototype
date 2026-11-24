"use client";

import { Info } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { getService } from "@/data/services";
import { fullName, getStylist } from "@/data/stylists";
import { formatDuration, formatINR } from "@/lib/format";
import { formatDateLong } from "@/lib/availability";
import { ANY_STYLIST, type BookingState } from "./bookingState";

/**
 * "Your selection" panel. Sticky beside the steps on desktop;
 * on mobile it docks to the bottom of the screen and expands on tap.
 */
export function Summary({ state }: { state: BookingState }) {
  const [open, setOpen] = useState(false);
  const service = state.serviceId ? getService(state.serviceId) : undefined;
  const stylist = state.stylistId && state.stylistId !== ANY_STYLIST ? getStylist(state.stylistId) : undefined;

  const rows: [string, string | null][] = [
    ["Service", service?.name ?? null],
    ["Artist", state.stylistId === ANY_STYLIST ? "First available" : stylist ? fullName(stylist) : null],
    ["Date", state.date ? formatDateLong(state.date) : null],
    ["Time", state.time],
    ["Duration", service ? formatDuration(service.durationMin) : null],
  ];

  const total = service ? (
    <>
      {service.priceFrom && <small className="mr-2 font-sans text-[11px] font-semibold tracking-[0.14em] text-taupe uppercase">from</small>}
      {formatINR(service.price)}
    </>
  ) : (
    "—"
  );

  return (
    <aside
      aria-label="Your selection"
      className={clsx(
        "bg-bone max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-50 max-lg:shadow-[0_-12px_40px_rgb(26_19_16/.12)] lg:sticky lg:top-28 lg:p-[clamp(24px,2.6vw,40px)]",
      )}
    >
      <button
        type="button"
        className="flex w-full items-center justify-between px-[var(--gutter)] py-4 lg:hidden"
        aria-expanded={open}
        aria-controls="summary-body"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="label">Your selection</span>
        <span className="font-serif text-[22px]">{total}</span>
      </button>

      <div id="summary-body" className={clsx("max-lg:max-h-[60svh] max-lg:overflow-auto max-lg:px-[var(--gutter)] max-lg:pb-6", !open && "max-lg:hidden")}>
        <h2 className="label max-lg:hidden">Your selection</h2>
        <dl className="mt-5 border-t border-line">
          {rows.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[96px_1fr] gap-3 border-b border-line py-3.5">
              <dt className="pt-0.5 text-[11.5px] font-semibold tracking-[0.16em] text-taupe uppercase">{label}</dt>
              <dd key={value ?? "empty"} className={value ? "animate-[summary-in_.7s_var(--ease-out-expo)] font-serif text-[19px] leading-snug" : "text-[15px] text-taupe"}>
                {value ?? "Not selected"}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex items-baseline justify-between">
          <span className="label text-taupe">Estimated total</span>
          <span className="font-serif text-[34px] leading-none">{total}</span>
        </div>
        <p className="mt-5 flex gap-2.5 border-t border-line pt-4 text-[13.5px] text-taupe">
          <Info aria-hidden="true" size={16} strokeWidth={1.6} className="mt-0.5 shrink-0" />
          Demo only. Nothing is sent or stored, and no payment is taken.
        </p>
      </div>
    </aside>
  );
}
