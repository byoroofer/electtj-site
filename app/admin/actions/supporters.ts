"use server";

import { z } from "zod";

import type { AdminActionState } from "@/lib/admin-form-state";
import { getAdminWriteContext } from "@/lib/admin-write-context";

const createSupporterSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required.").max(80),
  lastName: z.string().trim().max(80).optional(),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().max(30).optional(),
  city: z.string().trim().max(80).optional(),
  zip: z.string().trim().max(10).optional(),
  county: z.string().trim().max(80).optional(),
  source: z.string().trim().min(1, "Source is required.").max(120),
  districtRelevance: z.string().trim().max(120).optional(),
  notes: z.string().trim().max(1000).optional(),
});

export async function createSupporterAction(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const parsed = createSupporterSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    city: formData.get("city"),
    zip: formData.get("zip"),
    county: formData.get("county"),
    source: formData.get("source"),
    districtRelevance: formData.get("districtRelevance"),
    notes: formData.get("notes"),
  });
  const consentEmail = formData.get("consentEmail") === "on";
  const consentSms = formData.get("consentSms") === "on";

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted supporter fields and try again.",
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
      message: "Supporter saved in demo mode. Connect Supabase auth and env vars to persist records.",
    };
  }

  const payload = parsed.data;
  const normalizedEmail = payload.email.toLowerCase();

  const { data: supporter, error } = await context.client
    .from("supporters")
    .upsert(
      {
        first_name: payload.firstName,
        last_name: payload.lastName || null,
        email: normalizedEmail,
        phone: payload.phone || null,
        city: payload.city || null,
        zip: payload.zip || null,
        county: payload.county || null,
        source: payload.source,
        district_relevance: payload.districtRelevance || null,
        consent_email: consentEmail,
        consent_sms: consentSms,
        subscription_status: consentEmail ? "subscribed" : "pending",
        notes: payload.notes || null,
      },
      { onConflict: "email" },
    )
    .select("id")
    .single();

  if (error || !supporter) {
    return {
      status: "error",
      message: "We could not save this supporter record right now.",
    };
  }

  if (consentEmail) {
    const { error: subscriberError } = await context.client.from("email_subscribers").upsert(
      {
        supporter_id: supporter.id,
        email: normalizedEmail,
        status: "subscribed",
        source: payload.source,
      },
      { onConflict: "email" },
    );

    if (subscriberError) {
      return {
        status: "error",
        message: "The supporter record saved, but email subscriber sync failed.",
      };
    }
  }

  return {
    status: "success",
    message: "Supporter record saved successfully.",
  };
}
