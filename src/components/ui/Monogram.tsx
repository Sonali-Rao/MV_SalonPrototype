import clsx from "clsx";

/** "MV" monogram — the V set in gold italic. Decorative; pair with visible text or an aria-label. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span className={clsx("mono", className)} aria-hidden="true">
      <span>M</span>
      <span className="v">V</span>
    </span>
  );
}
