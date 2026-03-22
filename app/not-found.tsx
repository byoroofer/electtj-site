import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="page-shell py-10">
      <Card className="mx-auto max-w-3xl">
        <CardHeader className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
            404
          </p>
          <CardTitle className="display-font text-5xl leading-none sm:text-6xl">
            That page is outside the campaign path.
          </CardTitle>
          <CardDescription className="mx-auto max-w-2xl text-base leading-8">
            Use the rebuilt navigation to get back to the pages that matter most for voters,
            volunteers, supporters, and press.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Go home</ButtonLink>
          <ButtonLink href="/take-action" variant="secondary">
            Take action
          </ButtonLink>
        </CardContent>
      </Card>
    </div>
  );
}
