import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

type PublicPageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
  children: ReactNode;
};

export function PublicPageShell({
  aside,
  children,
  description,
  eyebrow,
  title,
}: PublicPageShellProps) {
  return (
    <div className="page-shell flex flex-col gap-10 sm:gap-14">
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div className="space-y-6">
          <Badge>{eyebrow}</Badge>
          <div className="space-y-4">
            <h1 className="display-font max-w-4xl text-5xl leading-[0.92] text-white sm:text-6xl">
              {title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">{description}</p>
          </div>
        </div>
        {aside ? (
          <Card className="overflow-hidden border-[rgba(242,205,142,0.12)] bg-[linear-gradient(180deg,rgba(16,24,42,0.92),rgba(8,14,28,0.94))] p-6 sm:p-7">
            {aside}
          </Card>
        ) : null}
      </section>
      {children}
    </div>
  );
}
