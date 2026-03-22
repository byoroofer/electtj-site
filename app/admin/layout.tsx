import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { getAdminAccess } from "@/lib/admin-access";

type AdminLayoutProps = {
  children: ReactNode;
};

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const access = await getAdminAccess();

  return <AdminShell access={access}>{children}</AdminShell>;
}
