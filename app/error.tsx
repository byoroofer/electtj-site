"use client";

import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ErrorPageProps = {
  error: Error;
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="page-shell py-10">
      <Card className="mx-auto max-w-3xl">
        <CardHeader className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
            Something broke
          </p>
          <CardTitle className="display-font text-5xl leading-none sm:text-6xl">
            The page hit a rough patch.
          </CardTitle>
          <CardDescription className="mx-auto max-w-2xl text-base leading-8">
            Try reloading this route or jump back to the campaign home page. The rebuilt interface
            is designed to recover without leaving visitors stranded.
          </CardDescription>
          <p className="mx-auto max-w-xl text-sm leading-7 text-slate-400">{error.message}</p>
        </CardHeader>
        <CardContent className="flex flex-wrap justify-center gap-3">
          <Button onClick={() => reset()} size="lg" type="button">
            Try again
          </Button>
          <ButtonLink href="/" size="lg" variant="secondary">
            Go home
          </ButtonLink>
        </CardContent>
      </Card>
    </div>
  );
}
