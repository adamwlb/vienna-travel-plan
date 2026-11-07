import type { ReactNode } from "react";

type PageLayoutProps = {
  title: string;
  description?: string;
  descriptionClassName?: string;
  children?: ReactNode;
};

export default function PageLayout({
  title,
  description,
  descriptionClassName = "max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400",
  children,
}: PageLayoutProps) {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-amber-700 dark:text-amber-400">
        {title}
      </h1>
      {description && <p className={descriptionClassName}>{description}</p>}
      {children}
    </main>
  );
}
