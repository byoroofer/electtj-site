import { AdminFormShell } from "@/components/admin/admin-form-shell";
import { ResearchTargetCreateForm } from "@/components/admin/research-target-create-form";

export default function NewResearchTargetPage() {
  return (
    <AdminFormShell
      backHref="/admin/research"
      backLabel="Back to research"
      description="Create a research target with the fields the campaign team will actually use later: type, priority, status, geography, source URL, and tags."
      eyebrow="Research"
      title="Create a research target"
    >
      <ResearchTargetCreateForm />
    </AdminFormShell>
  );
}
