import type { Service } from "@/types";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

/** ₹12,000 */
export const formatINR = (amount: number) => inr.format(amount);

/** "from ₹12,000" or "₹2,200" */
export const formatPrice = (s: Pick<Service, "price" | "priceFrom">) =>
  `${s.priceFrom ? "from " : ""}${formatINR(s.price)}`;

/** 45 → "45 min", 90 → "1 hr 30 min" */
export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h} hr${m ? ` ${m} min` : ""}`;
}

/** 1 → "01" */
export const pad2 = (n: number) => String(n).padStart(2, "0");
