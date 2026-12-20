import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  titleId?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("section-heading", className)}>
      <p className="section-index mono-label">{eyebrow}</p>
      <h2 id={titleId}>{title}</h2>
      {description ? <div className="section-heading__description">{description}</div> : null}
    </div>
  );
}
