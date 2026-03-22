"use server";

import { z } from "zod";

import type { AdminActionState } from "@/lib/admin-form-state";
import { getAdminWriteContext } from "@/lib/admin-write-context";

const createImportJobSchema = z.object({
  jobType: z.string().trim().min(1, "Import type is required.").max(80),
  sourceLabel: z.string().trim().min(1, "Source label is required.").max(120),
  fileName: z.string().trim().min(1, "File name is required.").max(200),
  rowsTotal: z.coerce.number().int().min(0, "Rows total must be 0 or greater."),
  notes: z.string().trim().max(1000).optional(),
});

export async function createImportJobAction(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const parsed = createImportJobSchema.safeParse({
    jobType: formData.get("jobType"),
    sourceLabel: formData.get("sourceLabel"),
    fileName: formData.get("fileName"),
    rowsTotal: formData.get("rowsTotal"),
    notes: formData.get("notes"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted import fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const context = await getAdminWriteContext();

  if (context.mode === "denied") {
    return {
      status: "error",
      message: context.message,
    };
  }

  if (context.mode === "demo") {
    return {
      status: "demo",
      message: "Import job created in demo mode. Connect Supabase to persist live jobs.",
    };
  }

  const payload = parsed.data;

  const { error } = await context.client.from("import_jobs").insert({
    job_type: payload.jobType,
    source_label: payload.sourceLabel,
    file_name: payload.fileName,
    rows_total: payload.rowsTotal,
    status: "pending",
    metadata: {
      notes: payload.notes || null,
    },
  });

  if (error) {
    return {
      status: "error",
      message: "We could not create this import job right now.",
    };
  }

  return {
    status: "success",
    message: "Import job created successfully.",
  };
}
