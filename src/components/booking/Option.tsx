import clsx from "clsx";
import type { ReactNode } from "react";

type Props = {
  name: string;
  value: string;
  checked: boolean;
  onSelect: (value: string) => void;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  media?: ReactNode;
};

/**
 * A large, row-style radio option. Uses a real <input type="radio"> so arrow keys,
 * screen readers and form semantics all work natively; only the visuals are custom.
 */
export function Option({ name, value, checked, onSelect, title, description, aside, media }: Props) {
  return (
    <label
      className={clsx(
        "grid cursor-pointer items-center gap-x-5 gap-y-1 border-b border-line px-2 py-5 transition-[background-color,padding] duration-500 ease-out-expo hover:bg-bone/50 has-checked:bg-bone has-checked:pl-4 has-focus-visible:outline-[1.5px] has-focus-visible:-outline-offset-2 has-focus-visible:outline-gold has-focus-visible:outline-solid",
        media ? "grid-cols-[auto_56px_1fr] sm:grid-cols-[auto_72px_1fr_auto]" : "grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto]",
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onSelect(value)} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="size-[18px] rounded-full border border-taupe transition-shadow peer-checked:border-espresso peer-checked:shadow-[inset_0_0_0_4px_var(--color-bone),inset_0_0_0_9px_var(--color-espresso)]"
      />
      {media}
      <span>
        <span className="block font-serif text-[23px] leading-tight">{title}</span>
        {description && <span className="mt-1 block text-[15px] leading-snug text-taupe">{description}</span>}
      </span>
      {aside && <span className={clsx("grid gap-0.5 sm:text-right", media ? "max-sm:hidden" : "col-start-2 sm:col-start-auto")}>{aside}</span>}
    </label>
  );
}
