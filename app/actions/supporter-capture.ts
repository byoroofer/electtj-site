"use server";

import { z } from "zod";

import { getSupabaseServiceRoleClient } from "@/lib/supabase/service-role";

const supporterCaptureSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required.").max(80),
  lastName: z.string().trim().max(80).optional(),
  email: z.string().trim().email("Enter a valid email address."),
  zip: z
    .string()
    .trim()
    .max(10, "ZIP code is too long.")
    .optional()
    .or(z.literal("")),
  interest: z.string().trim().max(120).optional(),
  source: z.string().trim().max(120).default("public_site"),
  sourcePage: z.string().trim().max(120).default("/"),
});

export type SupporterCaptureState = {
  status: "idle" | "success" | "error" | "demo";
  message: string;
  fieldErrors?: Partial<Record<"firstName" | "email" | "zip" | "consentEmail", string[]>>;
};

export const initialSupporterCaptureState: SupporterCaptureState = {
  status: "idle",
  message: "",
};

export async function submitSupporterCapture(
  _previousState: SupporterCaptureState,
  formData: FormData,
): Promise<SupporterCaptureState> {
  const parsed = supporterCaptureSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    zip: formData.get("zip"),
    interest: formData.get("interest"),
    source: formData.get("source"),
    sourcePage: formData.get("sourcePage"),
  });
  const consentEmail = formData.get("consentEmail") === "on";

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (!consentEmail) {
    return {
      status: "error",
      message: "Please confirm you want campaign updates before joining the list.",
      fieldErrors: {
        consentEmail: ["Consent is required for campaign email updates."],
      },
    };
  }

  const serviceRoleClient = getSupabaseServiceRoleClient();

  if (!serviceRoleClient) {
    return {
      status: "demo",
      message: "Supporter capture is in preview mode until Supabase is configured.",
    };
  }

  const payload = parsed.data;
  const normalizedEmail = payload.email.toLowerCase();
  const baseMetadata = {
    interest: payload.interest ?? "General updates",
    sourcePage: payload.sourcePage,
  };

  const { data: existingSupporter, error: fetchError } = await serviceRoleClient
    .from("supporters")
    .select("id, metadata")
    .eq("email", normalizedEmail)
    .limit(1)
    .maybeSingle();

  if (fetchError) {
    return {
      status: "error",
      message: "We could not save your signup right now. Please try again shortly.",
    };
  }

  let supporterId: string | null = existingSupporter?.id ?? null;

  if (supporterId) {
    const { error: updateError } = await serviceRoleClient
      .from("supporters")
      .update({
        first_name: payload.firstName,
        last_name: payload.lastName || null,
        email: normalizedEmail,
        zip: payload.zip || null,
        source: payload.source,
        consent_email: true,
        subscription_status: "subscribed",
        metadata: {
          ...(existingSupporter?.metadata ?? {}),
          ...baseMetadata,
        },
      })
      .eq("id", supporterId);

    if (updateError) {
      return {
        status: "error",
        message: "We could not update your campaign record. Please try again.",
      };
    }
  } else {
    const { data: insertedSupporter, error: insertError } = await serviceRoleClient
      .from("supporters")
      .insert({
        first_name: payload.firstName,
        last_name: payload.lastName || null,
        email: normalizedEmail,
        zip: payload.zip || null,
        source: payload.source,
        district_relevance: payload.zip ? "self-reported zip" : "unknown",
        consent_email: true,
        subscription_status: "subscribed",
        metadata: baseMetadata,
      })
      .select("id")
      .single();

    if (insertError || !insertedSupporter) {
      return {
        status: "error",
        message: "We could not add you to the campaign list right now. Please try again.",
      };
    }

    supporterId = insertedSupporter.id;
  }

  const { error: subscriberError } = await serviceRoleClient.from("email_subscribers").upsert(
    {
      supporter_id: supporterId,
      email: normalizedEmail,
      status: "subscribed",
      source: payload.source,
    },
    { onConflict: "email" },
  );

  if (subscriberError) {
    return {
      status: "error",
      message: "Your info was captured, but the email list sync needs a retry.",
    };
  }

  return {
    status: "success",
    message: "You are on the list. We will keep you posted with campaign updates.",
  };
}
