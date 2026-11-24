import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col items-start justify-center gap-8 pt-[var(--nav-h)]">
      <p className="label text-taupe">404</p>
      <h1 className="display">
        This page took <em>the day off.</em>
      </h1>
      <p className="lede text-taupe">The page you’re looking for doesn’t exist or has moved.</p>
      <ButtonLink href="/" variant="solid">
        Back to home
      </ButtonLink>
    </section>
  );
}
