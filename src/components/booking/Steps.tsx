"use client";

import Image from "next/image";
import { useMemo, type Dispatch, type ReactNode } from "react";
import clsx from "clsx";
import { categories, getService, servicesIn } from "@/data/services";
import { stylists } from "@/data/stylists";
import { formatDuration, formatPrice } from "@/lib/format";
import { formatDateLong, slotsFor, toISODate, upcomingOpenDates } from "@/lib/availability";
import { validateField, type DetailsField } from "@/lib/validation";
import { Monogram } from "@/components/ui/Monogram";
import { ANY_STYLIST, type BookingAction, type BookingState } from "./bookingState";
import { Option } from "./Option";

type StepProps = { state: BookingState; dispatch: Dispatch<BookingAction> };

/** Step wrapper: a fieldset named by a focusable heading (focus moves here on step change). */
function StepFrame({ id, title, intro, children }: { id: string; title: ReactNode; intro?: ReactNode; children: ReactNode }) {
  return (
    <fieldset aria-labelledby={id} className="min-w-0">
      <h2 id={id} tabIndex={-1} data-step-heading className="text-[clamp(32px,3.6vw,54px)]">
        {title}
      </h2>
      {intro && <p className="mt-3 text-taupe">{intro}</p>}
      <div className="mt-7">{children}</div>
    </fieldset>
  );
}

/* ---------------- Step 1: service ---------------- */
export function StepService({ state, dispatch }: StepProps) {
  return (
    <StepFrame id="step-service" title={<>Choose a <em>service</em></>}>
      <div role="group" aria-label="Service category" className="mb-7 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={state.category === c.id} onClick={() => dispatch({ type: "category", category: c.id })}>
            {c.name}
          </button>
        ))}
      </div>
      <div className="border-t border-line">
        {servicesIn(state.category).map((s) => (
          <Option
            key={s.id}
            name="service"
            value={s.id}
            checked={state.serviceId === s.id}
            onSelect={(id) => dispatch({ type: "service", id })}
            title={s.name}
            description={s.description}
            aside={
              <>
                <span className="font-serif text-[20px]">{formatPrice(s)}</span>
                <span className="label text-taupe">{formatDuration(s.durationMin)}</span>
              </>
            }
          />
        ))}
      </div>
    </StepFrame>
  );
}

/* ---------------- Step 2: artist ---------------- */
export function StepArtist({ state, dispatch }: StepProps) {
  const service = getService(state.serviceId ?? "");
  const able = stylists.filter((s) => service && s.categories.includes(service.category));
  const select = (id: string) => dispatch({ type: "stylist", id });

  return (
    <StepFrame id="step-artist" title={<>Choose your <em>artist</em></>} intro={service && <>Showing artists who offer {service.name}.</>}>
      <div className="border-t border-line">
        <Option
          name="stylist"
          value={ANY_STYLIST}
          checked={state.stylistId === ANY_STYLIST}
          onSelect={select}
          media={
            <span className="grid h-[70px] w-14 place-items-center bg-sand sm:h-[88px] sm:w-[72px]">
              <Monogram className="text-[28px]" />
            </span>
          }
          title="First available"
          description="We’ll match you with the right artist for your service."
          aside={<span className="label text-taupe">Most availability</span>}
        />
        {able.map((s) => (
          <Option
            key={s.id}
            name="stylist"
            value={s.id}
            checked={state.stylistId === s.id}
            onSelect={select}
            media={
              <span className="duo relative h-[70px] w-14 overflow-hidden sm:h-[88px] sm:w-[72px]">
                <Image src={s.image} alt="" fill sizes="72px" className="object-cover" />
              </span>
            }
            title={
              <>
                {s.firstName} <em>{s.lastName}</em>
              </>
            }
            description={`${s.role} · ${s.specialisms.slice(0, 2).join(", ")}`}
            aside={<span className="label text-taupe">{s.yearsExperience} yrs</span>}
          />
        ))}
      </div>
    </StepFrame>
  );
}

/* ---------------- Step 3: date & time ---------------- */
export function StepDateTime({ state, dispatch }: StepProps) {
  const dates = useMemo(() => upcomingOpenDates(14), []);
  const duration = getService(state.serviceId ?? "")?.durationMin ?? 60;
  const slots = state.date ? slotsFor(state.date, duration, state.stylistId ?? ANY_STYLIST) : [];

  return (
    <StepFrame id="step-time" title={<>Pick a <em>time</em></>}>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h3 id="date-label" className="label">
          Date
        </h3>
        <span className="text-[14px] text-taupe">Closed on Tuesdays</span>
      </div>
      <div role="radiogroup" aria-labelledby="date-label" className="-mx-1 mb-10 flex snap-x gap-2.5 overflow-x-auto px-1 pt-1 pb-3">
        {dates.map((d) => {
          const iso = toISODate(d);
          return (
            <label key={iso} className="relative shrink-0 cursor-pointer snap-start">
              <input
                type="radio"
                name="date"
                value={iso}
                checked={state.date === iso}
                onChange={() => dispatch({ type: "date", iso })}
                aria-label={formatDateLong(iso)}
                className="peer sr-only"
              />
              <span className="grid w-[84px] justify-items-center gap-0.5 border border-line py-4 transition-colors duration-300 peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-ivory peer-focus-visible:outline-[1.5px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold peer-focus-visible:outline-solid hover:border-espresso">
                <span className="label">{d.toLocaleDateString("en-IN", { weekday: "short" })}</span>
                <span className="font-serif text-[30px] leading-none">{d.getDate()}</span>
                <span className="text-[13px]">{d.toLocaleDateString("en-IN", { month: "short" })}</span>
              </span>
            </label>
          );
        })}
      </div>

      {state.date ? (
        <>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h3 id="time-label" className="label">
              Available times · {formatDateLong(state.date)}
            </h3>
            <span className="text-[14px] text-taupe">Demo availability</span>
          </div>
          <div role="radiogroup" aria-labelledby="time-label" className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-2.5">
            {slots.map((slot) => (
              <label key={slot.time} className={clsx("relative", slot.available ? "cursor-pointer" : "cursor-not-allowed")}>
                <input
                  type="radio"
                  name="time"
                  value={slot.time}
                  checked={state.time === slot.time}
                  disabled={!slot.available}
                  onChange={() => dispatch({ type: "time", time: slot.time })}
                  aria-label={slot.available ? slot.time : `${slot.time}, unavailable`}
                  className="peer sr-only"
                />
                <span className="block border border-line py-3 text-center text-[15px] tabular-nums transition-colors duration-300 peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-ivory peer-focus-visible:outline-[1.5px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold peer-focus-visible:outline-solid peer-disabled:border-dashed peer-disabled:bg-bone/50 peer-disabled:text-[#7a6d60] peer-disabled:line-through hover:border-espresso peer-disabled:hover:border-line">
                  {slot.time}
                </span>
              </label>
            ))}
          </div>
        </>
      ) : (
        <p className="text-taupe">Select a date to see available times.</p>
      )}
    </StepFrame>
  );
}

/* ---------------- Step 4: details ---------------- */
const fields: { id: Exclude<DetailsField, "notes" | "consent">; label: string; type: string; autoComplete: string; inputMode?: "tel" | "email"; placeholder?: string }[] = [
  { id: "name", label: "Full name", type: "text", autoComplete: "name" },
  { id: "phone", label: "Mobile number", type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "98765 43210" },
  { id: "email", label: "Email", type: "email", autoComplete: "email", inputMode: "email" },
];

export function StepDetails({ state, dispatch }: StepProps) {
  const { details, errors } = state;
  const checkOnBlur = (field: DetailsField) => {
    if (field !== "notes" && details[field]) {
      const msg = validateField(field, details);
      if (msg) dispatch({ type: "errors", errors: { ...errors, [field]: msg } });
    }
  };

  return (
    <StepFrame id="step-details" title={<>Your <em>details</em></>} intro="We only use these to confirm your visit. In this demo, nothing is sent or stored.">
      <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.id} className={clsx("grid gap-2", f.id === "email" && "sm:col-span-2")}>
            <label htmlFor={`f-${f.id}`} className="text-[13px] font-semibold tracking-[0.1em] uppercase">
              {f.label}
            </label>
            <input
              id={`f-${f.id}`}
              name={f.id}
              type={f.type}
              autoComplete={f.autoComplete}
              inputMode={f.inputMode}
              placeholder={f.placeholder}
              required
              value={details[f.id]}
              onChange={(e) => dispatch({ type: "field", field: f.id, value: e.target.value })}
              onBlur={() => checkOnBlur(f.id)}
              aria-invalid={!!errors[f.id]}
              aria-describedby={`e-${f.id}`}
              className="rounded-none border-0 border-b border-taupe bg-transparent pt-2.5 pb-3 text-[18px] transition-colors placeholder:text-[#8a7d70] focus:border-espresso focus:shadow-[0_1.5px_0_var(--color-espresso)] focus:outline-none aria-invalid:border-error"
            />
            <p id={`e-${f.id}`} className="min-h-[1.4em] text-[14px] text-error">
              {errors[f.id]}
            </p>
          </div>
        ))}

        <div className="grid gap-2 sm:col-span-2">
          <label htmlFor="f-notes" className="text-[13px] font-semibold tracking-[0.1em] uppercase">
            Anything we should know? <span className="font-normal tracking-normal text-taupe normal-case">Optional</span>
          </label>
          <textarea
            id="f-notes"
            name="notes"
            maxLength={400}
            rows={3}
            value={details.notes}
            onChange={(e) => dispatch({ type: "field", field: "notes", value: e.target.value })}
            className="resize-y rounded-none border-0 border-b border-taupe bg-transparent pt-2.5 pb-3 text-[16px] focus:border-espresso focus:shadow-[0_1.5px_0_var(--color-espresso)] focus:outline-none"
          />
        </div>

        <div className="grid gap-2 sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3.5 text-[15px]">
            <input
              type="checkbox"
              id="f-consent"
              checked={details.consent}
              onChange={(e) => dispatch({ type: "field", field: "consent", value: e.target.checked })}
              aria-invalid={!!errors.consent}
              aria-describedby="e-consent"
              className="mt-1 size-[18px] shrink-0 accent-espresso"
            />
            <span>I understand this is a portfolio demo and no appointment will be booked.</span>
          </label>
          <p id="e-consent" className="min-h-[1.4em] text-[14px] text-error">
            {errors.consent}
          </p>
        </div>
      </div>
    </StepFrame>
  );
}
