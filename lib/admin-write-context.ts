import { getAdminAccess } from "@/lib/admin-access";
import { getSupabaseServiceRoleClient } from "@/lib/supabase/service-role";

export type AdminWriteContext =
  | {
      mode: "live";
      client: NonNullable<ReturnType<typeof getSupabaseServiceRoleClient>>;
    }
  | {
      mode: "demo";
    }
  | {
      mode: "denied";
      message: string;
    };

export async function getAdminWriteContext(): Promise<AdminWriteContext> {
  const access = await getAdminAccess();

  if (access.mode === "authorized") {
    const client = getSupabaseServiceRoleClient();

    if (!client) {
      return {
        mode: "denied",
        message: "Supabase service access is not configured for admin writes.",
      };
    }

    return {
      mode: "live",
      client,
    };
  }

  if (access.mode === "demo") {
    return { mode: "demo" };
  }

  return {
    mode: "denied",
    message: "You do not have permission to perform this admin action.",
  };
}
