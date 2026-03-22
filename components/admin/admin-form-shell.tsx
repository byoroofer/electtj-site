import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type AdminFormShellProps = {
  backHref: string;
  backLabel: string;
  description: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export function AdminFormShell({
  backHref,
  backLabel,
  children,
  description,
  eyebrow,
  title,
}: AdminFormShellProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={backHref} variant="ghost">
          {backLabel}
        </ButtonLink>
      </div>

      <Card className="border-[rgba(242,205,142,0.16)]">
        <CardHeader className="space-y-4">
          <Badge className="w-fit">{eyebrow}</Badge>
          <CardTitle className="display-font text-5xl leading-none">{title}</CardTitle>
          <CardDescription className="max-w-3xl text-base leading-8">{description}</CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  );
}
