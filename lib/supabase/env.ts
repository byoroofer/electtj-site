export type SupabaseBrowserEnv = {
  url: string;
  anonKey: string;
};

export type SupabaseServerEnv = SupabaseBrowserEnv & {
  serviceRoleKey: string;
};

export function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL ?? "https://electtj.com";
}

export function getSupabaseBrowserEnv(): SupabaseBrowserEnv | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return { url, anonKey };
}

export function getSupabaseServerEnv(): SupabaseServerEnv | null {
  const browserEnv = getSupabaseBrowserEnv();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!browserEnv || !serviceRoleKey) {
    return null;
  }

  return {
    ...browserEnv,
    serviceRoleKey,
  };
}

export function hasSupabaseBrowserEnv() {
  return getSupabaseBrowserEnv() !== null;
}

export function hasSupabaseServerEnv() {
  return getSupabaseServerEnv() !== null;
}
