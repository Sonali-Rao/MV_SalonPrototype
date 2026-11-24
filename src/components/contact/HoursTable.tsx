"use client";

import { useSyncExternalStore } from "react";
import clsx from "clsx";
import { openingHours } from "@/data/salon";

const noop = () => () => {};

/** Opening hours with today highlighted. "Today" is only known in the browser, so the server renders none. */
export function HoursTable() {
  const today = useSyncExternalStore(noop, () => new Date().getDay(), () => -1);

  return (
    <table className="w-full border-collapse text-[16px]">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {openingHours.map((h) => {
          const isToday = h.dayIndex === today;
          return (
            <tr key={h.day} className={clsx("border-b border-line", !h.open && "text-taupe")}>
              <th scope="row" className={clsx("py-3 text-left font-normal", isToday && "font-semibold")}>
                {h.day}
                {isToday && <span className="label ml-2 text-gold-ink">Today</span>}
              </th>
              <td className={clsx("py-3 text-right tabular-nums", isToday && "font-semibold")}>{h.open ? `${h.open} – ${h.close}` : "Closed"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
