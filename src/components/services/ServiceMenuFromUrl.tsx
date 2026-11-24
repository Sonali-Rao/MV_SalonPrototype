"use client";

import { useSearchParams } from "next/navigation";
import { ServiceMenu, toFilter } from "./ServiceMenu";

/** Reads ?category= so links like /services?category=colour open pre-filtered. */
export function ServiceMenuFromUrl() {
  const category = toFilter(useSearchParams().get("category"));
  return <ServiceMenu key={category} initialCategory={category} />;
}
