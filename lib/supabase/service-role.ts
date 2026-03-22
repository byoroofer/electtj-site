import { createClient } from "@supabase/supabase-js";

import { getSupabaseServerEnv } from "@/lib/supabase/env";

export function getSupabaseServiceRoleClient() {
  const env = getSupabaseServerEnv();

  if (!env) {
    return null;
  }

  return createClient(env.url, env.serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
