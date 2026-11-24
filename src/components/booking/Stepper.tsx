import clsx from "clsx";
import { STEPS, canReach, isStepComplete, type BookingState, type Step } from "./bookingState";

/** Progress indicator. Completed steps are buttons you can jump back to. */
export function Stepper({ state, onGo }: { state: BookingState; onGo: (step: Step) => void }) {
  return (
    <nav aria-label="Booking progress" className="mb-[clamp(36px,4vw,56px)] border-b border-line">
      <ol className="grid grid-cols-4">
        {STEPS.map(({ step, label }) => {
          const current = state.step === step;
          const reachable = canReach(state, step);
          const done = step < state.step && isStepComplete(state, step);
          return (
            <li key={step}>
              <button
                type="button"
                onClick={() => onGo(step)}
                disabled={!reachable || current}
                aria-current={current ? "step" : undefined}
                className={clsx(
                  "-mb-px grid w-full gap-0.5 border-b-[1.5px] py-4 text-left transition-[opacity,border-color] duration-400 disabled:cursor-default",
                  current ? "border-espresso opacity-100" : "border-transparent",
                  !current && (done ? "opacity-80 hover:opacity-100" : "opacity-45"),
                )}
              >
                <span className="font-serif text-[22px] italic">0{step}</span>
                <span className="label max-sm:sr-only">
                  {label}
                  {done && <span className="sr-only"> (completed)</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
