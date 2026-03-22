"use client";

import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";

import {
  initialSupporterCaptureState,
  submitSupporterCapture,
} from "@/app/actions/supporter-capture";
import { supporterCaptureInterests } from "@/lib/campaign-content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type SupporterCaptureFormProps = {
  className?: string;
  description: string;
  source: string;
  sourcePage: string;
  title: string;
};

export function SupporterCaptureForm({
  className,
  description,
  source,
  sourcePage,
  title,
}: SupporterCaptureFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(
    submitSupporterCapture,
    initialSupporterCaptureState,
  );

  useEffect(() => {
    if (state.status === "success") {
      toast.success(state.message);
      formRef.current?.reset();
    } else if (state.status === "demo") {
      toast(state.message);
      formRef.current?.reset();
    } else if (state.status === "error" && state.message) {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <form action={formAction} className={cn("space-y-5", className)} ref={formRef}>
      <div className="space-y-2">
        <h3 className="text-2xl font-semibold text-white">{title}</h3>
        <p className="text-sm leading-7 text-slate-300">{description}</p>
      </div>

      <input name="source" type="hidden" value={source} />
      <input name="sourcePage" type="hidden" value={sourcePage} />

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
            First name
          </label>
          <Input name="firstName" placeholder="First name" required />
          {state.fieldErrors?.firstName?.[0] ? (
            <p className="text-sm text-rose-300">{state.fieldErrors.firstName[0]}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
            Last name
          </label>
          <Input name="lastName" placeholder="Last name" />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
            Email
          </label>
          <Input name="email" placeholder="you@example.com" required type="email" />
          {state.fieldErrors?.email?.[0] ? (
            <p className="text-sm text-rose-300">{state.fieldErrors.email[0]}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
            ZIP code
          </label>
          <Input name="zip" placeholder="75038" />
          {state.fieldErrors?.zip?.[0] ? (
            <p className="text-sm text-rose-300">{state.fieldErrors.zip[0]}</p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
          What do you want updates about?
        </label>
        <select
          className="flex h-12 w-full rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.05)] px-4 py-3 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(242,205,142,0.9)] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(7,16,31,1)]"
          defaultValue={supporterCaptureInterests[0]}
          name="interest"
        >
          {supporterCaptureInterests.map((interest) => (
            <option className="bg-slate-950 text-white" key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="flex items-start gap-3 rounded-[22px] border border-white/10 bg-white/5 px-4 py-3 text-sm leading-6 text-slate-300">
          <input className="mt-1 h-4 w-4 accent-[color:#f2cd8e]" name="consentEmail" type="checkbox" />
          <span>
            I want campaign updates, event invites, and action asks from TJ Ware for Congress.
          </span>
        </label>
        {state.fieldErrors?.consentEmail?.[0] ? (
          <p className="text-sm text-rose-300">{state.fieldErrors.consentEmail[0]}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button disabled={isPending} size="lg" type="submit">
          {isPending ? "Joining..." : "Join the campaign"}
        </Button>
        <p className="text-xs leading-6 text-slate-400">
          Your information is used for campaign communication and supporter follow-up only.
        </p>
      </div>
    </form>
  );
}
