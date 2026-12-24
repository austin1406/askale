import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-16 border-t border-border", className)}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">{children}</div>
    </section>
  );
}

/**
 * Left-aligned section heading. By default the supporting line sits to the right;
 * `stacked` puts it directly under the heading, so neighbouring sections don't all share one shape.
 */
export function SectionHeader({
  title,
  body,
  stacked,
  className,
}: {
  title: React.ReactNode;
  body?: React.ReactNode;
  stacked?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(stacked ? "max-w-2xl" : "grid gap-6 md:grid-cols-[1fr_1fr] md:items-end", className)}>
      <h2 className="font-display text-[2.1rem] leading-[1.05] font-medium text-balance sm:text-5xl">{title}</h2>
      {body && (
        <p className={cn("max-w-md text-muted-foreground text-pretty", stacked ? "mt-4 text-lg" : "md:justify-self-end")}>
          {body}
        </p>
      )}
    </div>
  );
}
