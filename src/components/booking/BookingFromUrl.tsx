"use client";

import { useSearchParams } from "next/navigation";
import { BookingFlow } from "./BookingFlow";

/** Reads ?service= and ?stylist= so "Book this" links arrive pre-filled. */
export function BookingFromUrl() {
  const params = useSearchParams();
  const service = params.get("service");
  const stylist = params.get("stylist");
  return <BookingFlow key={`${service}|${stylist}`} initialServiceId={service} initialStylistId={stylist} />;
}
