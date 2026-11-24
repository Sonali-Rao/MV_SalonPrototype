"use client";

import { useSyncExternalStore } from "react";

/**
 * The first-visit intro overlay and the hero animation need to agree on
 * "is the intro finished?". State lives on <html> as data attributes so it is
 * readable before React hydrates (see the inline script in layout.tsx).
 *
 *  data-intro="seen"   → intro skipped this session (or reduced motion)
 *  data-intro-done="1" → intro just finished playing
 */
const EVENT = "mv:intro-done";
const STORAGE_KEY = "mv-intro";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

function getSnapshot() {
  const ds = document.documentElement.dataset;
  return ds.intro === "seen" || ds.introDone === "1";
}

export function useIntroDone() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

export function markIntroDone() {
  document.documentElement.dataset.introDone = "1";
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* storage unavailable (private mode) — intro will simply replay */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Runs before first paint. Kept tiny and dependency-free. */
export const introBootScript = `try{if(sessionStorage.getItem('${STORAGE_KEY}')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.dataset.intro='seen'}catch(e){document.documentElement.dataset.intro='seen'}`;
