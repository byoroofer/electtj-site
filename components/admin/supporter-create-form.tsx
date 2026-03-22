"use client";

import type { ReactNode } from "react";
import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";

import { createSupporterAction } from "@/app/admin/actions/supporters";
import { initialAdminActionState } from "@/lib/admin-form-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function SupporterCreateForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(createSupporterAction, initialAdminActionState);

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
    <form action={formAction} className="space-y-6" ref={formRef}>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="First name" required>
          <Input name="firstName" placeholder="First name" required />
          <FieldError error={state.fieldErrors?.firstName?.[0]} />
        </Field>
        <Field label="Last name">
          <Input name="lastName" placeholder="Last name" />
        </Field>
        <Field label="Email" required>
          <Input name="email" placeholder="you@example.com" required type="email" />
          <FieldError error={state.fieldErrors?.email?.[0]} />
        </Field>
        <Field label="Phone">
          <Input name="phone" placeholder="(214) 555-0142" />
        </Field>
        <Field label="City">
          <Input name="city" placeholder="Irving" />
        </Field>
        <Field label="ZIP">
          <Input name="zip" placeholder="75038" />
        </Field>
        <Field label="County">
          <Input name="county" placeholder="Dallas County" />
        </Field>
        <Field label="Source" required>
          <Input defaultValue="admin_manual_entry" name="source" required />
        </Field>
      </div>

      <Field label="District relevance">
        <Input name="districtRelevance" placeholder="TX-24 likely voter, local leader, supporter, donor prospect" />
      </Field>

      <Field label="Notes">
        <Textarea name="notes" placeholder="Add organizer notes, context, or follow-up details." />
      </Field>

      <div className="grid gap-3 md:grid-cols-2">
        <label className="flex items-start gap-3 rounded-[22px] border border-white/10 bg-white/5 px-4 py-3 text-sm leading-6 text-slate-300">
          <input className="mt-1 h-4 w-4 accent-[color:#f2cd8e]" name="consentEmail" type="checkbox" />
          <span>Email consent on file</span>
        </label>
        <label className="flex items-start gap-3 rounded-[22px] border border-white/10 bg-white/5 px-4 py-3 text-sm leading-6 text-slate-300">
          <input className="mt-1 h-4 w-4 accent-[color:#f2cd8e]" name="consentSms" type="checkbox" />
          <span>SMS consent on file</span>
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button disabled={isPending} size="lg" type="submit">
          {isPending ? "Saving..." : "Save supporter"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  children,
  label,
  required,
}: {
  children: ReactNode;
  label: string;
  required?: boolean;
}) {
  return (
    <label className="space-y-2">
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
        {label}
        {required ? " *" : ""}
      </span>
      {children}
    </label>
  );
}

function FieldError({ error }: { error?: string }) {
  return error ? <p className="text-sm text-rose-300">{error}</p> : null;
}
