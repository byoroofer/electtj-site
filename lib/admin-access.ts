import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseServiceRoleClient } from "@/lib/supabase/service-role";

export type AdminAccess =
  | {
      mode: "demo";
      email: string;
      roleLabel: string;
      userName: string;
    }
  | {
      mode: "authorized";
      email: string;
      roleLabel: string;
      userName: string;
    }
  | {
      mode: "unauthorized";
    }
  | {
      mode: "forbidden";
      email: string;
    };

export async function getAdminAccess(): Promise<AdminAccess> {
  const serverClient = await getSupabaseServerClient();
  const serviceRoleClient = getSupabaseServiceRoleClient();

  if (!serverClient || !serviceRoleClient) {
    return {
      mode: "demo",
      email: "demo@electtj.com",
      roleLabel: "Campaign Admin",
      userName: "Demo Operator",
    };
  }

  const {
    data: { user },
  } = await serverClient.auth.getUser();

  if (!user) {
    return { mode: "unauthorized" };
  }

  const { data: roleRecord, error } = await serviceRoleClient
    .from("admin_roles")
    .select("role")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  if (error || !roleRecord) {
    return {
      mode: "forbidden",
      email: user.email ?? "unknown@electtj.com",
    };
  }

  const name =
    user.user_metadata?.full_name ??
    [user.user_metadata?.first_name, user.user_metadata?.last_name].filter(Boolean).join(" ") ??
    user.email ??
    "Campaign Admin";

  return {
    mode: "authorized",
    email: user.email ?? "unknown@electtj.com",
    roleLabel: formatRoleLabel(roleRecord.role),
    userName: String(name),
  };
}

function formatRoleLabel(value: string) {
  return value
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join(" ");
}
