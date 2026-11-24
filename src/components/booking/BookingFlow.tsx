"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useReducer, useRef } from "react";
import { bookingReference } from "@/lib/availability";
import { validateDetails, requiredFields } from "@/lib/validation";
import { easeOutExpo } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { bookingReducer, initialBooking, isStepComplete, type Step } from "./bookingState";
import { Stepper } from "./Stepper";
import { StepArtist, StepDateTime, StepDetails, StepService } from "./Steps";
import { Summary } from "./Summary";
import { Confirmation } from "./Confirmation";

const hints: Record<Step, string> = {
  1: "Choose a service to continue.",
  2: "Choose an artist to continue.",
  3: "Choose a date and an available time to continue.",
  4: "",
};

type Props = { initialServiceId?: string | null; initialStylistId?: string | null };

/** The four-step demo booking flow. All state lives in one reducer (see bookingState.ts). */
export function BookingFlow({ initialServiceId, initialStylistId }: Props) {
  const [state, dispatch] = useReducer(bookingReducer, { serviceId: initialServiceId, stylistId: initialStylistId }, initialBooking);
  const rootRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);
  const lenis = useLenis();

  // On step change: bring the flow into view if the user has scrolled past its top.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const root = rootRef.current;
    if (!root || root.getBoundingClientRect().top >= 0) return;
    if (lenis) lenis.scrollTo(root, { offset: -100, duration: 0.8 });
    else root.scrollIntoView({ block: "start" });
  }, [state.step, lenis]);

  // Once the old step has animated out and the new one is mounted, move focus to its
  // heading so keyboard and screen-reader users land at the start of the new step.
  const focusStepHeading = () =>
    requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>("[data-step-heading]")?.focus({ preventScroll: true }));

  const go = (step: Step) => dispatch({ type: "go", step });

  const next = () => {
    if (state.step < 4) return go((state.step + 1) as Step);
    const errors = validateDetails(state.details);
    if (Object.keys(errors).length) {
      dispatch({ type: "errors", errors });
      const first = requiredFields.find((f) => errors[f]);
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    dispatch({ type: "confirm", reference: bookingReference(`${state.details.email}|${state.date}|${state.time}`) });
  };

  const reset = () => {
    dispatch({ type: "reset" });
    window.history.replaceState(null, "", window.location.pathname);
  };

  if (state.reference) return <Confirmation state={state} onReset={reset} />;

  const complete = isStepComplete(state, state.step);
  const StepView = { 1: StepService, 2: StepArtist, 3: StepDateTime, 4: StepDetails }[state.step];

  return (
    <div ref={rootRef} className="grid items-start gap-[clamp(24px,5vw,96px)] lg:grid-cols-[minmax(0,1fr)_380px]">
      <div>
        <Stepper state={state} onGo={go} />
        <AnimatePresence mode="wait" initial={false} onExitComplete={focusStepHeading}>
          <motion.div
            key={state.step}
            className="min-h-[420px]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.22 } }}
            transition={{ duration: 0.45, ease: easeOutExpo }}
          >
            <StepView state={state} dispatch={dispatch} />
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <Button onClick={() => go((state.step - 1) as Step)} className={state.step === 1 ? "invisible" : ""}>
            Back
          </Button>
          <div className="flex items-center gap-4">
            <p className="text-[14px] text-taupe max-sm:hidden" aria-live="polite">
              {!complete && hints[state.step]}
            </p>
            <Button variant="solid" onClick={next} disabled={!complete}>
              {state.step === 4 ? "Confirm demo booking" : "Continue"}
            </Button>
          </div>
        </div>
      </div>
      <Summary state={state} />
    </div>
  );
}
