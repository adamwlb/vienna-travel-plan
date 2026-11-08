import type { ReactNode } from "react";

type ContentSectionProps = {
  title: string;
  headingLevel: 2 | 3;
  button?: ReactNode;
  children: ReactNode;
};

export default function ContentSection({
  title,
  headingLevel,
  button: action,
  children,
}: ContentSectionProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const headingColor =
    headingLevel === 2
      ? "text-amber-700 dark:text-amber-400"
      : "text-amber-600 dark:text-amber-500";

  return (
    <section className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
      <div className="min-w-0 space-y-1">
        <Heading
          className={`text-xl font-semibold tracking-tight ${headingColor}`}
        >
          {title}
        </Heading>
        {children}
      </div>
      {action && (
        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          {action}
        </div>
      )}
    </section>
  );
}
