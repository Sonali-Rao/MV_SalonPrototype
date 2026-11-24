"use client";

import { useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { markIntroDone } from "@/lib/intro";

const WORD = "MAISON VELOUR";

/**
 * First-visit intro: monogram and wordmark rise, then the panel lifts away.
 * Hidden before paint on repeat visits / reduced motion (html[data-intro="seen"]).
 */
export function Intro() {
  const [leaving, setLeaving] = useState(false);

  const finish = useCallback(() => {
    setLeaving(true);
    document.body.style.overflow = "";
    // Let the hero start rising while the panel is still lifting.
    window.setTimeout(markIntroDone, 450);
  }, []);

  useEffect(() => {
    if (document.documentElement.dataset.intro === "seen") return;
    document.body.style.overflow = "hidden";
    // The CSS letter animation starts at first paint, but this effect only runs once
    // JavaScript has loaded. Measure from page start so the lift always follows the logo.
    const t = window.setTimeout(finish, Math.max(400, 2600 - performance.now()));
    return () => window.clearTimeout(t);
  }, [finish]);

  return (
    <div
      className={clsx(
        "intro dark fixed inset-0 z-[150] grid place-items-center transition-[clip-path,visibility] duration-[1200ms] ease-luxe",
        leaving ? "invisible [clip-path:inset(0_0_100%_0)]" : "[clip-path:inset(0_0_0_0)]",
      )}
      aria-hidden={leaving}
    >
      <div className="grid justify-items-center gap-7 text-center" aria-hidden="true">
        <div className="mono overflow-hidden px-[0.1em] py-[0.05em] text-[clamp(84px,14vw,160px)]">
          <span className="inline-block translate-y-[110%] animate-[intro-rise_1.1s_var(--ease-out-expo)_forwards]">M</span>
          <span className="v inline-block translate-y-[110%] animate-[intro-rise_1.1s_var(--ease-out-expo)_0.15s_forwards]">V</span>
        </div>
        <div className="flex overflow-hidden font-serif text-[clamp(15px,2vw,21px)] tracking-[0.42em]">
          {WORD.split("").map((ch, i) => (
            <span
              key={i}
              className="inline-block translate-y-[110%] animate-[intro-rise_0.9s_var(--ease-out-expo)_forwards]"
              style={{ animationDelay: `${0.55 + i * 0.04}s` }}
            >
              {ch === " " ? " " : ch}
            </span>
          ))}
        </div>
        <p className="label animate-[intro-fade_0.8s_1.3s_forwards] text-taupe-light opacity-0">Quiet Luxury · Bengaluru</p>
      </div>
      <button type="button" onClick={finish} className="label absolute right-[var(--gutter)] bottom-7 p-2.5 text-taupe-light hover:text-ivory">
        Skip intro
      </button>
    </div>
  );
}
