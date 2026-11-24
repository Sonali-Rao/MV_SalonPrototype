import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { BookingFromUrl } from "@/components/booking/BookingFromUrl";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Choose a service, an artist and a time at Maison Velour. A portfolio demonstration — no real appointment is made.",
};

export default function BookPage() {
  return (
    <>
      <PageHeader
        label="Appointments"
        title={["Book a *visit*"]}
        lede="Four short steps. This is a portfolio demonstration — no real appointment will be made."
      />
      <div className="wrap pb-[clamp(140px,10vw,160px)]">
        <Suspense fallback={<BookingFlow />}>
          <BookingFromUrl />
        </Suspense>
      </div>
    </>
  );
}
