import type { ReactNode } from "react";

type ContentSectionProps = {
  title: string;
  headingLevel?: 2 | 3;
  children: ReactNode;
};

export default function ContentSection({
  title,
  headingLevel = 3,
  children,
}: ContentSectionProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const headingColor =
    headingLevel === 2
      ? "text-amber-700 dark:text-amber-400"
      : "text-amber-600 dark:text-amber-500";

  return (
    <section className="space-y-1">
      <Heading
        className={`text-xl font-semibold tracking-tight ${headingColor}`}
      >
        {title}
      </Heading>
      {children}
    </section>
  );
}
