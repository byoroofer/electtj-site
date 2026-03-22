"use server";

import { z } from "zod";

import type { AdminActionState } from "@/lib/admin-form-state";
import { getAdminWriteContext } from "@/lib/admin-write-context";

const createResearchTargetSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(160),
  entityType: z.string().trim().min(1, "Entity type is required.").max(80),
  summary: z.string().trim().max(1000).optional(),
  websiteUrl: z
    .string()
    .trim()
    .url("Enter a valid URL.")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().max(80).optional(),
  state: z.string().trim().max(40).optional(),
  priority: z.string().trim().min(1, "Priority is required.").max(40),
  status: z.string().trim().min(1, "Status is required.").max(40),
  tags: z.string().trim().max(300).optional(),
});

export async function createResearchTargetAction(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const parsed = createResearchTargetSchema.safeParse({
    name: formData.get("name"),
    entityType: formData.get("entityType"),
    summary: formData.get("summary"),
    websiteUrl: formData.get("websiteUrl"),
    city: formData.get("city"),
    state: formData.get("state"),
    priority: formData.get("priority"),
    status: formData.get("status"),
    tags: formData.get("tags"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted research fields and try again.",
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
      message: "Research target saved in demo mode. Connect Supabase to persist live records.",
    };
  }

  const payload = parsed.data;
  const tags = (payload.tags ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  const { error } = await context.client.from("research_targets").insert({
    name: payload.name,
    entity_type: payload.entityType,
    summary: payload.summary || null,
    website_url: payload.websiteUrl || null,
    city: payload.city || null,
    state: payload.state || null,
    priority: payload.priority,
    status: payload.status,
    tags,
  });

  if (error) {
    return {
      status: "error",
      message: "We could not save this research target right now.",
    };
  }

  return {
    status: "success",
    message: "Research target saved successfully.",
  };
}
