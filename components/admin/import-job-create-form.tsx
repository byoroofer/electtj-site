"use client";

import type { ReactNode } from "react";
import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";

import { createImportJobAction } from "@/app/admin/actions/imports";
import { initialAdminActionState } from "@/lib/admin-form-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ImportJobCreateForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(createImportJobAction, initialAdminActionState);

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
        <Field label="Import type" required>
          <select
            className="flex h-12 w-full rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.05)] px-4 py-3 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(242,205,142,0.9)] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(7,16,31,1)]"
            defaultValue="supporters_csv"
            name="jobType"
          >
            <option className="bg-slate-950 text-white" value="supporters_csv">
              Supporters CSV
            </option>
            <option className="bg-slate-950 text-white" value="email_subscribers_csv">
              Email subscribers CSV
            </option>
            <option className="bg-slate-950 text-white" value="volunteers_csv">
              Volunteers CSV
            </option>
          </select>
        </Field>
        <Field label="Source label" required>
          <Input defaultValue="campaign_manual_import" name="sourceLabel" required />
        </Field>
        <Field label="File name" required>
          <Input name="fileName" placeholder="tx24-supporters-march.csv" required />
        </Field>
        <Field label="Rows total" required>
          <Input defaultValue="0" min="0" name="rowsTotal" required type="number" />
          <FieldError error={state.fieldErrors?.rowsTotal?.[0]} />
        </Field>
      </div>

      <Field label="Import notes">
        <Textarea name="notes" placeholder="Describe the source, expected segments, or cleanup context." />
      </Field>

      <div className="flex flex-wrap gap-3">
        <Button disabled={isPending} size="lg" type="submit">
          {isPending ? "Creating..." : "Create import job"}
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
