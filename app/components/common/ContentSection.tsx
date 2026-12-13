import type { ReactNode } from "react";

type ContentSectionProps = {
  title: string;
  headingLevel: 2 | 3;
  icon?: ReactNode;
  button?: ReactNode;
  children: ReactNode;
};

export default function ContentSection({
  title,
  headingLevel,
  icon,
  button: action,
  children,
}: ContentSectionProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const headingColor = "text-red-700 dark:text-red-400";

  return (
    <section className="space-y-1">
      <div className="flex min-h-12 items-center justify-between gap-3">
        <Heading
          className={`flex min-w-0 flex-1 items-center gap-2 text-xl font-semibold tracking-tight ${headingColor}`}
        >
          {icon}
          {title}
        </Heading>
        {action && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {action}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
