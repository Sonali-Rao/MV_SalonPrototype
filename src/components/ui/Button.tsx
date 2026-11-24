import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps } from "react";

type Variant = "outline" | "solid" | "light";
const variantClass: Record<Variant, string> = { outline: "", solid: "btn-solid", light: "btn-light" };

type LinkProps = ComponentProps<typeof Link> & { variant?: Variant };
type NativeProps = ComponentProps<"button"> & { variant?: Variant };

/** Pill button rendered as a Next.js link. */
export function ButtonLink({ variant = "outline", className, ...props }: LinkProps) {
  return <Link className={clsx("btn", variantClass[variant], className)} {...props} />;
}

/** Pill button rendered as a native <button>. Defaults to type="button". */
export function Button({ variant = "outline", className, type = "button", ...props }: NativeProps) {
  return <button type={type} className={clsx("btn", variantClass[variant], className)} {...props} />;
}
