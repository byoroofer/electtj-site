"use client";

import type { ReactNode } from "react";
import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";

import { createResearchTargetAction } from "@/app/admin/actions/research";
import { initialAdminActionState } from "@/lib/admin-form-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ResearchTargetCreateForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(
    createResearchTargetAction,
    initialAdminActionState,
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
    <form action={formAction} className="space-y-6" ref={formRef}>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Target name" required>
          <Input name="name" placeholder="Regional housing pressure" required />
          <FieldError error={state.fieldErrors?.name?.[0]} />
        </Field>
        <Field label="Entity type" required>
          <select
            className="flex h-12 w-full rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.05)] px-4 py-3 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(242,205,142,0.9)] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(7,16,31,1)]"
            defaultValue="issue"
            name="entityType"
          >
            <option className="bg-slate-950 text-white" value="issue">
              Issue
            </option>
            <option className="bg-slate-950 text-white" value="person">
              Person
            </option>
            <option className="bg-slate-950 text-white" value="organization">
              Organization
            </option>
            <option className="bg-slate-950 text-white" value="institution">
              Institution
            </option>
          </select>
        </Field>
        <Field label="Website URL">
          <Input name="websiteUrl" placeholder="https://example.com" />
          <FieldError error={state.fieldErrors?.websiteUrl?.[0]} />
        </Field>
        <Field label="Priority" required>
          <select
            className="flex h-12 w-full rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.05)] px-4 py-3 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(242,205,142,0.9)] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(7,16,31,1)]"
            defaultValue="normal"
            name="priority"
          >
            <option className="bg-slate-950 text-white" value="low">
              Low
            </option>
            <option className="bg-slate-950 text-white" value="normal">
              Normal
            </option>
            <option className="bg-slate-950 text-white" value="high">
              High
            </option>
          </select>
        </Field>
        <Field label="City">
          <Input name="city" placeholder="Irving" />
        </Field>
        <Field label="State">
          <Input defaultValue="TX" name="state" placeholder="TX" />
        </Field>
        <Field label="Status" required>
          <select
            className="flex h-12 w-full rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.05)] px-4 py-3 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(242,205,142,0.9)] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(7,16,31,1)]"
            defaultValue="active"
            name="status"
          >
            <option className="bg-slate-950 text-white" value="active">
              Active
            </option>
            <option className="bg-slate-950 text-white" value="watch">
              Watch
            </option>
            <option className="bg-slate-950 text-white" value="archived">
              Archived
            </option>
          </select>
        </Field>
        <Field label="Tags">
          <Input name="tags" placeholder="housing, affordability, district, local media" />
        </Field>
      </div>

      <Field label="Summary">
        <Textarea name="summary" placeholder="Explain why this target matters and what the team is tracking." />
      </Field>

      <div className="flex flex-wrap gap-3">
        <Button disabled={isPending} size="lg" type="submit">
          {isPending ? "Saving..." : "Save research target"}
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
