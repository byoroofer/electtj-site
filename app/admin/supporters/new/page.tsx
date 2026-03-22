import { AdminFormShell } from "@/components/admin/admin-form-shell";
import { SupporterCreateForm } from "@/components/admin/supporter-create-form";

export default function NewSupporterPage() {
  return (
    <AdminFormShell
      backHref="/admin/supporters"
      backLabel="Back to CRM"
      description="Create a supporter record with source attribution, consent status, district context, and notes. In demo mode this behaves honestly as a preview; with Supabase configured it writes live."
      eyebrow="Supporters / CRM"
      title="Create a supporter record"
    >
      <SupporterCreateForm />
    </AdminFormShell>
  );
}
