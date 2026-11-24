import clsx from "clsx";
import type { ReactNode } from "react";

type Props = {
  index?: string;
  children: ReactNode;
  className?: string;
  id?: string;
  /** Use "h2" when the label is the only heading of its section. */
  as?: "p" | "h2";
};

/** Editorial section index, e.g. "(02) Services ———". */
export function SectionLabel({ index, children, className, id, as: Tag = "p" }: Props) {
  return (
    <Tag id={id} className={clsx("label idx", className)}>
      {index && <span aria-hidden="true">({index})</span>}
      <span>{children}</span>
    </Tag>
  );
}
