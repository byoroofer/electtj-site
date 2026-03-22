import { notFound } from "next/navigation";

import { AdminModulePage } from "@/components/admin/admin-module-page";
import { getAdminSection, adminSections } from "@/lib/admin-nav";
import { adminModuleContent } from "@/lib/demo-data";

type AdminSectionPageProps = {
  params: Promise<{
    section: string;
  }>;
};

export function generateStaticParams() {
  return adminSections.map((section) => ({
    section: section.slug,
  }));
}

export default async function AdminSectionPage({ params }: AdminSectionPageProps) {
  const { section: slug } = await params;
  const section = getAdminSection(slug);
  const module = adminModuleContent[slug];

  if (!section || !module) {
    notFound();
  }

  return <AdminModulePage module={module} section={section} />;
}
